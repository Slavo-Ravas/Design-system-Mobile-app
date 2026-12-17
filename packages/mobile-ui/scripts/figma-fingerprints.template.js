/* global figma, __COMPONENTS__, __BASE__, __DETAIL__ */
// Figma Plugin API script TEMPLATE, the same as in the web library. Don't run it directly: `node scripts/figma-fingerprints.mjs --script`
// fills in the component list and the stored hashes, and prints the script to run with use_figma (read-only).
//
// A fingerprint describes a component's structure: sizes, auto layout, radius, which variables and styles it
// uses, its children and their order. It records variable NAMES, not values, so a theme change (a new
// primary colour) leaves it alone and only a design change to the component itself (padding, height, new
// child, new variant) changes it.

const COMPONENTS = __COMPONENTS__; // { name: nodeId }
const BASE = __BASE__; // stored hashes { name: "structure/properties" }: the result lists only what differs
const DETAIL = __DETAIL__; // null, or a component name: return its description lines instead of hashes

const h = (s) => {
  let x = 2166136261;
  for (let i = 0; i < s.length; i++) {
    x ^= s.charCodeAt(i);
    x = Math.imul(x, 16777619);
  }
  return (x >>> 0).toString(36);
};
const varNames = new Map();
async function varName(alias) {
  if (!alias || !alias.id) return null;
  if (!varNames.has(alias.id)) {
    const v = await figma.variables.getVariableByIdAsync(alias.id);
    varNames.set(alias.id, v ? v.name : "?");
  }
  return varNames.get(alias.id);
}
const styleNames = new Map();
async function styleName(id) {
  if (typeof id !== "string" || !id) return null;
  if (!styleNames.has(id)) {
    const s = await figma.getStyleByIdAsync(id);
    styleNames.set(id, s ? s.name : "?");
  }
  return styleNames.get(id);
}
const r = (n) => (typeof n === "number" ? Math.round(n * 100) / 100 : n === figma.mixed ? "mixed" : n);
const hex2 = (n) => Math.round(n * 255).toString(16).padStart(2, "0");

async function paints(list, styleId) {
  const style = await styleName(styleId);
  if (style) return `style:${style}`;
  if (!Array.isArray(list)) return r(list);
  const out = [];
  for (const p of list) {
    if (p.visible === false) continue;
    if (p.type !== "SOLID") {
      out.push(p.type);
      continue;
    }
    const v = await varName(p.boundVariables && p.boundVariables.color);
    out.push(v ? `var:${v}` : `#${hex2(p.color.r)}${hex2(p.color.g)}${hex2(p.color.b)}@${r(p.opacity ?? 1)}`);
  }
  return out.join("+");
}

/** One line per node, children indented below it. */
async function describe(n, depth, lines) {
  const bv = n.boundVariables || {};
  const parts = [n.type, JSON.stringify(n.name)];
  if (n.visible === false) parts.push("hidden");
  // Only fixed sizes: a hugging or filling size follows the text and the theme font, which aren't design
  // changes of the component itself. An instance's size comes from its own component (changing Button's
  // height isn't a change of Dialog), so it counts only where the designer overrode it.
  const main = n.type === "INSTANCE" ? await n.getMainComponentAsync() : null;
  // A group's size is the box around its children (text included), not a design value of its own.
  if ("width" in n && n.type !== "TEXT" && n.type !== "GROUP") {
    const fixed = (axis) => !("layoutSizingHorizontal" in n) || n[axis] === "FIXED";
    const own = (k) => !main || r(n[k]) !== r(main[k]);
    const w = fixed("layoutSizingHorizontal") && own("width") ? r(n.width) : "~";
    const hgt = fixed("layoutSizingVertical") && own("height") ? r(n.height) : "~";
    parts.push(`${w}x${hgt}`);
  }
  if ("opacity" in n && n.opacity !== 1) parts.push(`op${r(n.opacity)}`);
  if ("layoutMode" in n && n.layoutMode && n.layoutMode !== "NONE") {
    const sp = async (k) => (bv[k] ? `{${await varName(bv[k])}}` : r(n[k]));
    parts.push(
      `${n.layoutMode} p${await sp("paddingTop")},${await sp("paddingRight")},${await sp("paddingBottom")},${await sp("paddingLeft")} gap${await sp("itemSpacing")} ${n.primaryAxisAlignItems}/${n.counterAxisAlignItems} ${n.primaryAxisSizingMode}/${n.counterAxisSizingMode}`,
    );
  }
  if ("layoutSizingHorizontal" in n) parts.push(`size:${n.layoutSizingHorizontal}/${n.layoutSizingVertical}`);
  if ("cornerRadius" in n && n.type !== "TEXT") {
    // Each corner as its variable name where one is bound (so a theme radius change doesn't count), else its value.
    const corner = async (k) => (bv[k] ? `{${await varName(bv[k])}}` : r(k in n ? n[k] : n.cornerRadius));
    const corners = [];
    for (const k of ["topLeftRadius", "topRightRadius", "bottomRightRadius", "bottomLeftRadius"]) corners.push(await corner(k));
    const radius = corners.every((c) => c === corners[0]) ? corners[0] : corners.join("/");
    if (radius) parts.push(`radius:${radius}`);
  }
  if ("fills" in n && n.type !== "INSTANCE") parts.push(`fill:${await paints(n.fills, n.fillStyleId)}`);
  if ("strokes" in n && Array.isArray(n.strokes) && n.strokes.length) {
    parts.push(`stroke:${await paints(n.strokes, n.strokeStyleId)}/${r(n.strokeWeight)}/${n.strokeAlign}`);
  }
  if ("effects" in n && Array.isArray(n.effects) && n.effects.length) {
    parts.push(`effect:${(await styleName(n.effectStyleId)) || n.effects.map((e) => e.type).join("+")}`);
  }
  if (n.type === "TEXT") {
    const ts = await styleName(n.textStyleId);
    parts.push(ts ? `text:${ts}` : `text:${r(n.fontSize)}/${n.fontName === figma.mixed ? "mixed" : n.fontName.style}`);
  }
  if (n.type === "INSTANCE") {
    const owner = main && main.parent && main.parent.type === "COMPONENT_SET" ? main.parent.name : main ? main.name : "?";
    const props = Object.entries(n.componentProperties || {})
      .filter(([, p]) => p.type === "VARIANT" || p.type === "BOOLEAN")
      .map(([k, p]) => `${k.split("#")[0]}=${p.value}`)
      .join(",");
    parts.push(`of:${owner}${main ? `[${main.name}]` : ""} ${props}`);
  }
  lines.push(`${"  ".repeat(depth)}${parts.join(" ")}`);
  if (n.type === "INSTANCE" || !("children" in n)) return; // an instance's insides belong to its own component
  for (const c of n.children) await describe(c, depth + 1, lines);
}

// Result: { hashes, components, missing, unchanged }. `hashes` lists only components whose
// "<structure hash>/<properties hash>" differs from BASE (or that BASE doesn't have), so the result stays small;
// `unchanged` counts the rest. `components` lists the Figma properties (name, type, properties) of
// every main node (not parts) whose properties hash differs.
// With DETAIL: { name, properties, text } — the lines the structure hash is built from, to diff two files.
const result = { hashes: {}, components: {}, missing: [], unchanged: 0 };
for (const [name, id] of Object.entries(COMPONENTS)) {
  if (DETAIL && name !== DETAIL) continue;
  const node = await figma.getNodeByIdAsync(id);
  if (!node || (node.type !== "COMPONENT" && node.type !== "COMPONENT_SET")) {
    result.missing.push(name);
    continue;
  }
  const variants = node.type === "COMPONENT_SET" ? node.children.filter((c) => c.type === "COMPONENT") : [node];
  const blocks = [];
  for (const v of variants) {
    const lines = [];
    await describe(v, 0, lines);
    blocks.push(lines.join("\n"));
  }
  const props =
    node.type === "COMPONENT_SET" || !(node.parent && node.parent.type === "COMPONENT_SET")
      ? Object.entries(node.componentPropertyDefinitions)
          .map(([k, d]) => `${k.split("#")[0]}:${d.type}:${(d.variantOptions || []).join("|")}`)
          .sort()
          .join(";")
      : "";
  if (DETAIL) return { name, properties: props, text: blocks.sort().join("\n\n") };
  const hash = `${h(blocks.sort().join("\n\n"))}/${h(props)}`;
  if (BASE[name] === hash) {
    result.unchanged++;
    continue;
  }
  result.hashes[name] = hash;
  const propsChanged = !BASE[name] || BASE[name].split("/")[1] !== hash.split("/")[1];
  if (!name.includes(" › ") && propsChanged) {
    // A variant can't list properties; its component set does.
    const owner = node.type === "COMPONENT" && node.parent && node.parent.type === "COMPONENT_SET" ? node.parent : node;
    const defs = Object.entries(owner.componentPropertyDefinitions || {});
    result.components[name] = {
      name: owner.name,
      type: owner.type === "COMPONENT_SET" ? "component set" : "component",
      properties: defs
        .map(([k, d]) => (d.type === "VARIANT" ? `${k}=${d.variantOptions.join("/")}` : `${k.split("#")[0]} (${d.type.toLowerCase()})`))
        .join("; "),
    };
  }
}
if (DETAIL && !result.missing.length) throw new Error(`${DETAIL} is not in the component list`);
return result;
