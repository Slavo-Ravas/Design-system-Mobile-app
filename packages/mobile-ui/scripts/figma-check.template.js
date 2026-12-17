// The part of figma-check.mjs that runs inside Figma with `use_figma`. It only reads.
// CHECK is printed above it: each component's name and a hash of its properties from the snapshot, the baseline of known findings,
// and the mode ("check" returns new problems, "snapshot" returns every finding for a new baseline).
const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
const known = new Set(CHECK.baseline.split(' '));
const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const hex = (c) => '#' + [c.r, c.g, c.b].map((v) => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
const out = { missing: [], redrawn: [], props: [], findings: [], newComponents: [], all: [], scanned: 0 };
const structure = (n) => {
  const variants = {}, props = [];
  for (const [key, def] of Object.entries(n.componentPropertyDefinitions || {})) {
    if (def.type === 'VARIANT') variants[key] = def.variantOptions.length > 30 ? ['(' + def.variantOptions.length + ' options)'] : def.variantOptions;
    else props.push(key.replace(/#[^#]*$/, ''));
  }
  return { name: n.name, variants, props };
};
const add = (set, node, kind, value) => {
  const key = hash([set.id, node.name, kind, value].join('|')).slice(0, 5);
  out.all.push(key);
  if (!known.has(key)) out.findings.push([set.id, set.name, node.id, node.name, kind, value]);
};
const bound = (node, field) => !!(node.boundVariables && node.boundVariables[field]);
const scan = (set, node) => {
  if (node.visible === false) return;
  for (const [field, kind] of [['fills', 'fill'], ['strokes', 'stroke']]) {
    const paints = node[field];
    if (Array.isArray(paints)) paints.forEach((p) => { if (p.type === 'SOLID' && p.visible !== false && !(p.boundVariables && p.boundVariables.color)) add(set, node, kind, hex(p.color)); });
  }
  if (node.layoutMode && node.layoutMode !== 'NONE') {
    for (const f of ['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft']) if (node[f] > 0 && !bound(node, f)) add(set, node, f, node[f]);
    if (node.itemSpacing > 0 && node.primaryAxisAlignItems !== 'SPACE_BETWEEN' && !bound(node, 'itemSpacing')) add(set, node, 'gap', node.itemSpacing);
  }
  if (typeof node.cornerRadius === 'number' && node.cornerRadius > 0 && !bound(node, 'topLeftRadius') && !bound(node, 'cornerRadius')) add(set, node, 'radius', node.cornerRadius);
  if (node.type === 'TEXT' && (!node.textStyleId || node.textStyleId === figma.mixed)) add(set, node, 'text-style', node.characters.slice(0, 20));
  if (node.type === 'INSTANCE') return;
  if ('children' in node) node.children.forEach((c) => scan(set, c));
};
for (const [id, snap] of Object.entries(CHECK.components)) {
  const n = await figma.getNodeByIdAsync(id);
  if (!n) {
    out.missing.push([id, snap[0]]);
    continue;
  }
  const now = structure(n);
  if (hash(JSON.stringify(now)) !== snap[1]) out.props.push([id, now]);
  for (const [key, values] of Object.entries(now.variants)) for (const v of values) if (!v.startsWith('(') && !KEBAB.test(v)) add(n, n, 'variant-value', key + '=' + v);
  if (CHECK.skipScan.includes(id)) continue;
  for (const root of n.type === 'COMPONENT_SET' ? n.children : [n]) scan(n, root);
  out.scanned++;
}
// Components on library pages that the snapshot does not know: new, or a deleted one drawn again.
const names = new Map(Object.entries(CHECK.components).map(([id, c]) => [c[0], id]));
for (const page of figma.root.children.filter((p) => p.name.startsWith('🔴') && !CHECK.skipPages.includes(p.name))) {
  await page.loadAsync();
  for (const c of page.findAll((x) => (x.type === 'COMPONENT_SET' || (x.type === 'COMPONENT' && x.parent.type !== 'COMPONENT_SET')))) {
    if (CHECK.components[c.id] || /^[_.]/.test(c.name) || CHECK.known.includes(c.id)) continue;
    const old = names.get(c.name);
    if (old && out.missing.some(([m]) => m === old)) out.redrawn.push([old, c.id, c.name]);
    else out.newComponents.push([c.id, c.name, page.name]);
  }
}
if (CHECK.mode === 'count') { const byKind = {}; for (const f of out.findings) byKind[f[4]] = (byKind[f[4]] || 0) + 1; return { findings: out.findings.length, byKind, missing: out.missing, props: out.props.length, newComponents: out.newComponents.map(([, n, p]) => p + ' / ' + n), scanned: out.scanned }; }
if (CHECK.mode === 'snapshot') return { all: out.all.join(' '), known: out.newComponents.map(([id]) => id).join(','), scanned: out.scanned, missing: out.missing };
delete out.all;
return out;
