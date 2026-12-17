// Read-only use_figma script: can the design rules be read from the Templates page? Run it as is on the project's
// Figma file (the design-rules skill, step 1). It changes nothing.
// For every section `<N>. <Name>` and frame `<Name> / <State>` it reports what makes a rule unreadable:
//   handDrawn   shapes or text outside library instances that look like controls (rectangles, vectors, ellipses
//               with a fill or stroke), or frames that copy an instance's insides (detached instances)
//   noAutoLayout frames with children but without auto layout
//   looseSpacing paddings and gaps not bound to a spacing variable (0 is fine)
//   rawColour   fills or strokes not bound to a variable or style
//   rawText     text without a text style
// and which of the states listed in docs/templates.md have no frame yet (`missingStates`). Keep STATES in step
// with that file.
const PAGE = 'Templates';
const STATES = {
  'Sign-in': ['Default', 'Error', 'Signing in'],
  Overview: ['Default', 'Loading', 'Empty', 'Error'],
  List: ['Default', 'Loading', 'Empty', 'Empty – no results', 'Error'],
  Detail: ['Default', 'Loading', 'Not found', 'Error'],
  Form: ['Default', 'Filled', 'Error', 'Sending', 'Success'],
  Settings: ['Default', 'Saved', 'Confirmation'],
};
const page = figma.root.children.find((p) => p.name === PAGE);
if (!page) return { error: `No page named ${PAGE}` };
await page.loadAsync();

const bound = (n, key) => n.boundVariables && n.boundVariables[key];
const paintBound = (n, key, styleKey) => {
  if (n[styleKey]) return true;
  const list = n[key];
  if (!Array.isArray(list)) return true;
  const vars = (n.boundVariables && n.boundVariables[key]) || [];
  return list.every((p, i) => p.visible === false || p.type !== 'SOLID' || (p.boundVariables && p.boundVariables.color) || vars[i]);
};

function audit(frame) {
  const out = { handDrawn: [], noAutoLayout: [], looseSpacing: [], rawColour: [], rawText: [] };
  const add = (list, n, what) => list.length < 8 && list.push(`${n.id} ${n.name}${what ? `: ${what}` : ''}`);
  const walk = (n, top) => {
    if (n.type === 'INSTANCE') return; // its insides belong to the library
    if (['RECTANGLE', 'VECTOR', 'ELLIPSE', 'POLYGON', 'STAR', 'LINE'].includes(n.type)) {
      const visible = (l) => Array.isArray(l) && l.some((p) => p.visible !== false);
      if (visible(n.fills) || visible(n.strokes)) add(out.handDrawn, n, n.type.toLowerCase());
    }
    if (n.type === 'TEXT') {
      if (!n.textStyleId) add(out.rawText, n, JSON.stringify(n.characters.slice(0, 30)));
      return;
    }
    if (!top && 'fills' in n && !paintBound(n, 'fills', 'fillStyleId')) add(out.rawColour, n, 'fill');
    if ('strokes' in n && !paintBound(n, 'strokes', 'strokeStyleId')) add(out.rawColour, n, 'stroke');
    if (n.type === 'FRAME' && 'children' in n && n.children.length) {
      if (!n.layoutMode || n.layoutMode === 'NONE') add(out.noAutoLayout, n);
      else {
        const loose = ['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'itemSpacing'].filter((k) => n[k] && !bound(n, k));
        if (loose.length) add(out.looseSpacing, n, loose.map((k) => `${k} ${n[k]}`).join(', '));
      }
    }
    if ('children' in n) for (const c of n.children) walk(c, false);
  };
  walk(frame, true);
  return Object.fromEntries(Object.entries(out).filter(([, v]) => v.length));
}

const templates = [];
for (const section of page.children.filter((c) => c.type === 'SECTION' || c.type === 'FRAME')) {
  const frames = section.type === 'SECTION' ? section.children.filter((c) => c.type === 'FRAME') : [section];
  const name = section.type === 'SECTION' ? section.name.replace(/^\d+\.\s*/, '') : section.name.split(' / ')[0];
  const states = frames.map((f) => f.name.split(' / ').slice(1).join(' / '));
  const wanted = STATES[name] || [];
  const problems = {};
  for (const f of frames) {
    const found = audit(f);
    if (Object.keys(found).length) problems[`${f.id} ${f.name}`] = found;
  }
  templates.push({
    template: name,
    section: section.id,
    frames: frames.map((f) => `${f.id} ${f.name}`),
    missingStates: wanted.filter((s) => !states.includes(s)),
    hasDark: states.some((s) => /dark/i.test(s)),
    problems,
  });
}
const missingTemplates = Object.keys(STATES).filter((t) => !templates.some((x) => x.template === t));
return { page: page.id, missingTemplates, templates };
