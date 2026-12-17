// Refreshes docs/figma-components.json, the snapshot of component names, variants and properties in Figma.
//   node scripts/figma-components.mjs script [extra node ids…]  prints code for the Figma tool `use_figma`. It only reads.
//   node scripts/figma-components.mjs save <file>                 writes the result of that code into the snapshot.
// The code compares each component with the snapshot in Figma and returns only those that differ (and how many are the
// same), so on an unchanged file the result is a few lines. `save` then also records which file the snapshot is of.
import { readFileSync, writeFileSync } from 'node:fs';
import { loadProject } from './project.mjs';
import { PKG } from './specs.mjs';

const SNAPSHOT = `${PKG}docs/figma-components.json`;
const project = loadProject();
// Sets with more options than this (flags, crypto symbols) keep only the count.
const MANY = 30;

const [command, ...rest] = process.argv.slice(2);
const current = JSON.parse(readFileSync(SNAPSHOT, 'utf8'));

/** The same hash the Figma code computes, of one component's entry. */
const hash = (s) => {
  let x = 2166136261;
  for (let i = 0; i < s.length; i++) {
    x ^= s.charCodeAt(i);
    x = Math.imul(x, 16777619);
  }
  return (x >>> 0).toString(36);
};

if (command === 'script') {
  const ids = [...new Set([...Object.keys(current.components), ...rest])];
  const stored = Object.fromEntries(
    ids.filter((id) => current.components[id]).map((id) => [project.projectNode(id), hash(JSON.stringify(current.components[id]))]),
  );
  console.log(`const ids = ${JSON.stringify(ids.map(project.projectNode))};
const stored = ${JSON.stringify(stored)};
const h = ${hash.toString()};
const out = {};
const missing = [];
let unchanged = 0;
for (const id of ids) {
  const node = await figma.getNodeByIdAsync(id);
  if (!node || (node.type !== 'COMPONENT_SET' && node.type !== 'COMPONENT')) { missing.push(id); continue; }
  const variants = {};
  const props = [];
  for (const [key, def] of Object.entries(node.componentPropertyDefinitions || {})) {
    if (def.type === 'VARIANT') variants[key] = def.variantOptions.length > ${MANY} ? ['(' + def.variantOptions.length + ' options)'] : def.variantOptions;
    else props.push(key.replace(/#[^#]*$/, ''));
  }
  const entry = { name: node.name, variants, props };
  if (stored[id] === h(JSON.stringify(entry))) unchanged++;
  else out[id] = entry;
}
return { components: out, missing, unchanged };`);
} else if (command === 'save') {
  const result = JSON.parse(readFileSync(rest[0], 'utf8'));
  if (result.missing?.length) {
    console.error(`Not found in Figma: ${result.missing.join(', ')}. Fix the ids first (or nodeOverrides in project.config.json).`);
    process.exit(1);
  }
  const before = current.components;
  // The project's Figma file may have copies with new IDs; the snapshot keeps the base IDs. The result lists only what
  // differs from the snapshot; the rest stays as it is.
  const after = { ...before, ...Object.fromEntries(Object.entries(result.components).map(([id, value]) => [project.baseNode(id), value])) };
  for (const id of new Set([...Object.keys(before), ...Object.keys(after)])) {
    if (JSON.stringify(before[id]) !== JSON.stringify(after[id])) console.log(`${id} ${after[id]?.name ?? before[id].name}: changed`);
  }
  const snapshot = {
    source: { fileKey: project.fileKey, exported: new Date().toISOString().slice(0, 10), note: current.source.note },
    components: after,
  };
  writeFileSync(SNAPSHOT, `${JSON.stringify(snapshot, null, 2)}\n`);
  const changed = Object.keys(result.components).length;
  console.log(`Saved ${Object.keys(after).length} components (${changed} changed, ${result.unchanged ?? 0} the same) of Figma file ${project.fileKey}. Run npm run check:specs.`);
} else {
  console.log('Usage: node scripts/figma-components.mjs script [ids…] | save <file>');
}
