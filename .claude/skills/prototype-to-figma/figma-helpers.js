/* global figma */
/* eslint-disable no-unused-vars -- helpers pasted into use_figma scripts, each uses only some of them */
// prototype-to-figma helpers. Paste this block at the top of every use_figma script that builds or checks a screen
// (each use_figma run is isolated, so helpers don't carry over). Everything is looked up by name, so it works in any
// project copy of the library; component IDs come from the inventory (docs/figma-nodes.json + nodeOverrides).
// Adapted from the web library's file of the same name: sizes are in px, as scripts/screen-inventory.mjs prints them,
// and frames are named `<Screen> / <State>` (docs/templates.md).

const VARS = Object.fromEntries((await figma.variables.getLocalVariablesAsync()).map((v) => [v.name, v]));
const STYLES = Object.fromEntries((await figma.getLocalTextStylesAsync()).map((s) => [s.name, s]));
const WARN = [];

/** Set properties by their short names ("Text", "Show Left Icon", "Variant"); the "#123:4" suffix is found for you. */
function set(inst, props) {
  const defs = inst.componentProperties;
  const out = {};
  for (const [k, v] of Object.entries(props)) {
    const key = Object.keys(defs).find((x) => x.split("#")[0] === k);
    if (!key) throw new Error(`"${inst.name}" has no property "${k}". It has: ${Object.keys(defs).map((x) => x.split("#")[0]).join(", ")}`);
    out[key] = typeof v === "boolean" && defs[key].type === "VARIANT" ? String(v) : v;
  }
  inst.setProperties(out);
  return inst;
}

/** Instance of a component or component set. Variant values pick the variant; other props are set after. */
async function comp(id, props = {}) {
  const node = await figma.getNodeByIdAsync(id);
  if (!node) throw new Error("No component " + id);
  let main = node;
  if (node.type === "COMPONENT_SET") {
    const variantKeys = Object.keys(node.componentPropertyDefinitions).filter((k) => node.componentPropertyDefinitions[k].type === "VARIANT");
    const wanted = Object.fromEntries(Object.entries(props).filter(([k]) => variantKeys.includes(k)).map(([k, v]) => [k, String(v)]));
    main = node.children.find((c) => Object.entries(wanted).every(([k, v]) => c.variantProperties[k] === v));
    if (!main) throw new Error(`${node.name}: no variant ${JSON.stringify(wanted)}`);
  }
  const inst = main.createInstance();
  const rest = Object.fromEntries(Object.entries(props).filter(([k]) => !(node.type === "COMPONENT_SET" && node.componentPropertyDefinitions[k]?.type === "VARIANT")));
  if (Object.keys(rest).length) set(inst, rest);
  return inst;
}

/** First nested instance (or node) with this name, e.g. nested(card, "Typography / Muted"). */
const nested = (root, name) => root.findOne((n) => n.name === name);

/**
 * Bind a size in px from the inventory to its spacing variable (16 → spacing/4, 6 → spacing/1-5). A size the file has
 * no variable for gets the nearest smaller one and a warning for the hand-over: never a raw number.
 */
const SPACING = Object.keys(VARS).filter((n) => /^spacing\/\d+(-5)?$/.test(n)).map((n) => ({ name: n, px: Number(n.split("/")[1].replace("-", ".")) * 4 }));
function space(node, field, px) {
  if (!px) { node[field] = 0; return; }
  let name = px === 1 ? "spacing/px" : SPACING.find((s) => s.px === px)?.name;
  if (!name) {
    const near = SPACING.filter((s) => s.px < px).sort((a, b) => b.px - a.px)[0];
    name = near.name;
    WARN.push(`${node.name}: ${field} is ${px}px in code; no variable for it, bound ${name}`);
  }
  node.setBoundVariable(field, VARS[name]);
}

/** Colour variable as a fill: paint("base/background"). */
function paint(name) {
  const v = VARS[name];
  if (!v) throw new Error("No colour variable " + name);
  return figma.variables.setBoundVariableForPaint({ type: "SOLID", color: { r: 0, g: 0, b: 0 } }, "color", v);
}

/**
 * Auto-layout frame from an inventory box: { dir: "row" | "col", gap, pad: [t, r, b, l], fill: "base/…", w, h,
 * align: "center" | "end", justify: "between" | "center" | "end", border: "all" | "bottom" | ["top", "bottom"] }. gap and pad are px.
 * Width and height hug unless w / h are given (resize() resets hug, so the sizing modes are set after it).
 */
function frame(name, o = {}) {
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = o.dir === "row" ? "HORIZONTAL" : "VERTICAL";
  f.fills = o.fill ? [paint(o.fill)] : [];
  f.clipsContent = false;
  space(f, "itemSpacing", o.gap ?? 0);
  const [t, r, b, l] = o.pad ?? [0, 0, 0, 0];
  space(f, "paddingTop", t); space(f, "paddingRight", r); space(f, "paddingBottom", b); space(f, "paddingLeft", l);
  if (o.w || o.h) f.resize(o.w ?? 100, o.h ?? 100);
  f.primaryAxisSizingMode = (f.layoutMode === "HORIZONTAL" ? o.w : o.h) ? "FIXED" : "AUTO";
  f.counterAxisSizingMode = (f.layoutMode === "HORIZONTAL" ? o.h : o.w) ? "FIXED" : "AUTO";
  f.counterAxisAlignItems = { center: "CENTER", end: "MAX", "flex-end": "MAX" }[o.align] ?? "MIN";
  f.primaryAxisAlignItems = { between: "SPACE_BETWEEN", "space-between": "SPACE_BETWEEN", center: "CENTER", end: "MAX", "flex-end": "MAX" }[o.justify] ?? "MIN";
  if (o.border) {
    // A 1px line inside the frame (as Figma and the library draw it), colour base/border.
    f.strokes = [paint("base/border")];
    f.strokeAlign = "INSIDE";
    const sides = o.border === "all" ? ["top", "right", "bottom", "left"] : [].concat(o.border);
    for (const side of ["top", "right", "bottom", "left"]) f["stroke" + side[0].toUpperCase() + side.slice(1) + "Weight"] = sides.includes(side) ? 1 : 0;
  }
  return f;
}

/**
 * The phone frame (design rule L-01): 375 × 812, vertical auto layout, base/background. Pass h for a screen that
 * scrolls, or null to let the height follow the content. The status bar, Nav Bar and content go in with
 * add(…, { stretch: true }); the part between the bars also gets fill: true, except when the height is null.
 */
function phone(name, h = 812) {
  const f = frame(name, { dir: "col", fill: "base/background", w: 375, h: h ?? undefined });
  f.clipsContent = true;
  return f;
}

/**
 * Append a child. fill: true = takes the rest of the parent's main axis (flex-1); stretch: true = fills the cross axis
 * (w-full in a column). Uses layoutSizing* = "FILL", which also works when the child hugs its own content.
 */
function add(parent, child, { fill = false, stretch = false } = {}) {
  parent.appendChild(child);
  const vertical = parent.layoutMode === "VERTICAL";
  if (fill) child[vertical ? "layoutSizingVertical" : "layoutSizingHorizontal"] = "FILL";
  if (stretch) child[vertical ? "layoutSizingHorizontal" : "layoutSizingVertical"] = "FILL";
  return child;
}

/**
 * Text that no Typography component fits (text-xs captions). Always a text style and a colour variable, never raw
 * values. List every one in the hand-over.
 */
async function rawText(chars, { size = "xs", weight = "normal", color = "muted-foreground" } = {}) {
  const styleName = `text-${size}/leading-normal/${weight}`;
  const style = STYLES[styleName];
  if (!style) throw new Error("No text style " + styleName);
  const t = figma.createText();
  await figma.loadFontAsync(style.fontName);
  await t.setTextStyleIdAsync(style.id);
  t.characters = chars;
  t.fills = [paint("base/" + color)];
  t.name = chars.slice(0, 40);
  return t;
}

/** Dark copy of a screen frame: a clone with the "3. Mode" collection set to Dark, placed to the right. The status bar's dark variant is set after. */
async function darkCopy(screen) {
  const coll = (await figma.variables.getLocalVariableCollectionsAsync()).find((c) => c.name === "3. Mode");
  const dark = screen.clone();
  screen.parent.appendChild(dark);
  dark.name = screen.name + " / Dark";
  dark.x = screen.x + screen.width + 80;
  dark.y = screen.y;
  dark.setExplicitVariableModeForCollection(coll, coll.modes.find((m) => m.name === "Dark").modeId);
  return dark;
}

/**
 * Check: everything outside an instance. Allowed are auto-layout frames (bound spacing, fills from variables) and the
 * listed rawText exceptions. Returns the layers to fix.
 */
function audit(root) {
  const raw = [], unbound = [];
  (function walk(n) {
    if (n.type === "INSTANCE") return;
    if (["TEXT", "VECTOR", "RECTANGLE", "ELLIPSE", "LINE", "POLYGON", "STAR", "BOOLEAN_OPERATION", "GROUP"].includes(n.type)) raw.push(`${n.type} "${n.name}" in ${n.parent.name}`);
    if (n.type === "FRAME") {
      const bv = n.boundVariables ?? {};
      const solid = (n.fills ?? []).filter((f) => f.type === "SOLID" && f.visible !== false);
      if (solid.some((f) => !f.boundVariables?.color)) unbound.push(`fill of "${n.name}"`);
      for (const k of ["itemSpacing", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft"]) if (n[k] && !bv[k]) unbound.push(`${k}=${n[k]} of "${n.name}"`);
    }
    if ("children" in n) n.children.forEach(walk);
  })(root);
  return { raw, unbound };
}

// ---- flow layout: one section per flow, read left to right ----
// Annotations (header, labels, arrows) are siblings of the screen frames inside the section, never their children.
// Page coordinates are layout, not design values, so they are plain numbers. Typography IDs in the base
// file (+ nodeOverrides): ids = { h3: "26:225", large: "26:319", small: "26:324", muted: "36:56" }. use_figma has no plugin data, so the step of a frame is read
// from its label ("2a · …", "… (dark)"), and a label belongs to the frame it sits right above.
const FLOW = { pad: 80, gapX: 240, gapY: 120, label: 56, beside: 80, between: 400, darkGap: 240 };

/** The flow's section on the page: the existing one of that name (a second run) or a new one below the others. */
function flowSection(page, name) {
  const old = page.children.find((n) => n.type === "SECTION" && n.name === name);
  if (old) return old;
  const s = figma.createSection();
  page.appendChild(s);
  s.name = name;
  s.fills = [paint("base/muted")];
  const others = page.children.filter((n) => n.type === "SECTION" && n !== s);
  s.x = 0;
  s.y = others.length ? Math.max(...others.map((n) => n.y + n.height)) + FLOW.between : 0;
  return s;
}

/**
 * Typography instance with its text, as an annotation (named so checkFlow can find it). Typography components have a
 * fixed width with the text filling it, so a short label wraps word by word: make the text and the instance hug.
 */
async function note(id, text, name) {
  const t = await comp(id, { Text: text });
  t.name = name;
  const txt = t.findOne((n) => n.type === "TEXT");
  if (txt) {
    await figma.loadFontAsync(txt.fontName);
    txt.layoutSizingHorizontal = "HUG";
    txt.textAutoResize = "WIDTH_AND_HEIGHT";
  }
  if (t.layoutMode && t.layoutMode !== "NONE") t.layoutSizingHorizontal = "HUG";
  return t;
}

/** Flow header at the section's top left: name (H3), one sentence (Muted), ticket key with its link (Small). */
async function flowHeader(section, { title, description, ticket, url, ids }) {
  section.findAll((n) => n.name === "Flow header").forEach((n) => n.remove());
  const h = frame("Flow header", { dir: "col", gap: 8 });
  add(h, await note(ids.h3, title, "Flow title"));
  if (description) add(h, await note(ids.muted, description, "Flow description"));
  if (ticket) {
    const link = add(h, await note(ids.small, ticket, "Flow ticket"));
    const t = link.findOne((n) => n.type === "TEXT");
    if (url && t) {
      try { await figma.loadFontAsync(t.fontName); t.hyperlink = { type: "URL", value: url }; }
      catch (e) { WARN.push("Ticket link not set: " + e.message); }
    }
  }
  section.appendChild(h);
  h.x = FLOW.pad; h.y = FLOW.pad;
  return h;
}

/** Step label above a screen frame: "1 · Trips", "2a · New trip – error". */
async function stepLabel(screen, text, id) {
  const l = await note(id, text, "Label / " + text);
  screen.parent.appendChild(l);
  l.x = screen.x;
  l.y = screen.y - l.height - 16;
  return l;
}

/** Arrow from one point to another (right or down) with a short text: the action, or the branch's condition. */
async function arrow(parent, from, to, text, id) {
  const dx = to.x - from.x, dy = to.y - from.y;
  const v = figma.createVector();
  parent.appendChild(v);
  await v.setVectorNetworkAsync({
    vertices: [{ x: 0, y: 0 }, { x: dx, y: dy, strokeCap: "ARROW_LINES" }],
    segments: [{ start: 0, end: 1 }],
    regions: [],
  });
  v.x = from.x; v.y = from.y;
  v.strokes = [paint("base/muted-foreground")];
  v.strokeWeight = 2;
  v.name = "Arrow / " + (text || "next");
  if (text) {
    const t = await note(id, text, "Arrow label / " + text);
    parent.appendChild(t);
    if (dy === 0) { t.x = from.x + (dx - t.width) / 2; t.y = from.y - t.height - 8; }
    else { t.x = from.x + 12; t.y = from.y + (dy - t.height) / 2; }
    if (dy === 0 && t.width > dx) WARN.push(`Arrow label "${text}" is wider than the gap: shorten it`);
  }
  return v;
}

/**
 * Place a flow's frames in its section and add labels and arrows. steps (in order):
 * [{ label: "1 · Trips", screen, dark?, action: "Tap New trip",
 *    branches: [{ label: "1a · Trips – empty", screen, dark?, when: "No trips yet" }] }]
 * Main path = one row, left to right, tops aligned; branches below their step in the same column.
 * dark: null | "below" (the same grid again under the light one, with a "Dark" heading) | "beside" (right of each frame).
 */
async function layoutFlow(section, steps, { ids, dark = null }) {
  // Clear old annotations of this flow (a second run), keep the frames.
  section.findChildren((n) => /^(Label|Arrow|Arrow label) \/ /.test(n.name) || n.name === "Dark heading").forEach((n) => n.remove());
  const header = section.findChild((n) => n.name === "Flow header");
  const top = (header ? header.y + header.height : FLOW.pad) + FLOW.gapY + FLOW.label;
  const items = [];
  let x = FLOW.pad, bottom = top;
  steps.forEach((step, si) => {
    const column = [{ ...step, main: true }, ...(step.branches ?? [])];
    let y = top, width = 0;
    column.forEach((it, bi) => {
      if (!/^\d+[a-z]? · /.test(it.label)) throw new Error(`Label "${it.label}" must start with "<n> · " or "<n><letter> · "`);
      section.appendChild(it.screen);
      it.screen.x = x; it.screen.y = y;
      let w = it.screen.width;
      if (dark === "beside" && it.dark) {
        section.appendChild(it.dark);
        it.dark.x = x + w + FLOW.beside; it.dark.y = y;
        w += FLOW.beside + it.dark.width;
      }
      width = Math.max(width, w);
      items.push({ ...it, si, bi });
      y += it.screen.height + FLOW.gapY + FLOW.label;
    });
    bottom = Math.max(bottom, y - FLOW.gapY - FLOW.label);
    x += width + FLOW.gapX;
  });
  if (dark === "below") {
    const head = await note(ids.h3, "Dark", "Dark heading");
    section.appendChild(head);
    head.x = FLOW.pad; head.y = bottom + FLOW.darkGap;
    const shift = head.y + head.height + FLOW.gapY + FLOW.label - top;
    for (const it of items) if (it.dark) {
      section.appendChild(it.dark);
      it.dark.x = it.screen.x; it.dark.y = it.screen.y + shift;
    }
  }
  for (const it of items) {
    await stepLabel(it.screen, it.label, ids.large);
    if (dark && it.dark) await stepLabel(it.dark, it.label + " (dark)", ids.large);
  }
  // Arrows: between main steps (action), and down each column (condition).
  const rows = dark === "below" ? [false, true] : [false];
  for (const useDark of rows) {
    const node = (it) => (useDark ? it.dark : it.screen);
    const mains = items.filter((it) => it.bi === 0 && node(it));
    for (let i = 0; i < mains.length - 1; i++) {
      const a = node(mains[i]), b = node(mains[i + 1]);
      const right = dark === "beside" && mains[i].dark ? mains[i].dark : a;
      await arrow(section, { x: right.x + right.width + 16, y: a.y + 120 }, { x: b.x - 16, y: a.y + 120 }, mains[i].action, ids.muted);
    }
    for (const it of items.filter((i) => i.bi > 0 && node(i))) {
      const prev = node(items.find((p) => p.si === it.si && p.bi === it.bi - 1));
      const cur = node(it);
      await arrow(section, { x: cur.x + 80, y: prev.y + prev.height + 16 }, { x: cur.x + 80, y: cur.y - FLOW.label - 16 }, it.when, ids.muted);
    }
  }
  const kids = section.children;
  section.resizeWithoutConstraints(
    Math.max(...kids.map((n) => n.x + n.width)) + FLOW.pad,
    Math.max(...kids.map((n) => n.y + n.height)) + FLOW.pad,
  );
}

/** Check a flow's section (read-only): header, a label per frame, order left to right, branches below, no overlaps. */
function checkFlow(section) {
  const problems = [];
  const kids = section.children;
  if (!kids.some((n) => n.name === "Flow header")) problems.push("No flow header");
  const screens = kids.filter((n) => n.type === "FRAME" && / \/ /.test(n.name));
  const labels = kids.filter((n) => n.name.startsWith("Label / "));
  const steps = [];
  for (const s of screens) {
    const l = labels.find((n) => Math.abs(n.x - s.x) < 1 && n.y + n.height <= s.y && s.y - (n.y + n.height) <= 24);
    if (!l) { problems.push(`No step label above "${s.name}"`); continue; }
    const m = /^Label \/ (\d+)([a-z]?) · .*?( \(dark\))?$/.exec(l.name);
    if (!m) { problems.push(`Label "${l.name}" doesn't start with a step number`); continue; }
    steps.push({ s, step: Number(m[1]), branch: m[2], dark: !!m[3] });
  }
  for (const isDark of [false, true]) {
    const row = steps.filter((t) => t.dark === isDark);
    const mains = row.filter((t) => !t.branch).sort((a, b) => a.step - b.step);
    for (let i = 1; i < mains.length; i++) {
      if (mains[i].s.x <= mains[i - 1].s.x) problems.push(`Step ${mains[i].step} is not right of step ${mains[i - 1].step}`);
      if (mains[i].s.y !== mains[0].s.y) problems.push(`Step ${mains[i].step} is not in the main row`);
    }
    for (const b of row.filter((t) => t.branch)) {
      const main = mains.find((m) => m.step === b.step);
      if (!main) problems.push(`"${b.s.name}" has no step ${b.step}`);
      else if (Math.abs(b.s.x - main.s.x) >= 1 || b.s.y <= main.s.y) problems.push(`"${b.s.name}" is not below step ${b.step}`);
    }
  }
  const boxes = kids.filter((n) => n.type !== "VECTOR");
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i], b = boxes[j];
    if (a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height) problems.push(`"${a.name}" overlaps "${b.name}"`);
  }
  return { problems, screens: screens.length, labels: labels.length };
}
// ---- end of helpers ----
