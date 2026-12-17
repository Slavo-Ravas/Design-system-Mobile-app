// Refreshes docs/figma-components.json, the snapshot of component names, variants and properties in Figma.
//   node scripts/figma-components.mjs script [extra node ids…]  prints code for the Figma tool `use_figma`. It only reads.
//   node scripts/figma-components.mjs save <file>                 writes the result of that code into the snapshot.
import { readFileSync, writeFileSync } from 'node:fs';
import { loadProject } from './project.mjs';
import { PKG } from './specs.mjs';

const SNAPSHOT = `${PKG}docs/figma-components.json`;
const project = loadProject();
// Sets with more options than this (flags, crypto symbols) keep only the count.
const MANY = 30;

const [command, ...rest] = process.argv.slice(2);
const current = JSON.parse(readFileSync(SNAPSHOT, 'utf8'));

if (command === 'script') {
  const ids = [...new Set([...Object.keys(current.components), ...rest])].map(project.projectNode);
  console.log(`const ids = ${JSON.stringify(ids)};
const out = {};
const missing = [];
for (const id of ids) {
  const node = await figma.getNodeByIdAsync(id);
  if (!node || (node.type !== 'COMPONENT_SET' && node.type !== 'COMPONENT')) { missing.push(id); continue; }
  const variants = {};
  const props = [];
  for (const [key, def] of Object.entries(node.componentPropertyDefinitions || {})) {
    if (def.type === 'VARIANT') variants[key] = def.variantOptions.length > ${MANY} ? ['(' + def.variantOptions.length + ' options)'] : def.variantOptions;
    else props.push(key.replace(/#[^#]*$/, ''));
  }
  out[id] = { name: node.name, variants, props };
}
return { components: out, missing };`);
} else if (command === 'save') {
  const result = JSON.parse(readFileSync(rest[0], 'utf8'));
  if (result.missing?.length) {
    console.error(`Not found in Figma: ${result.missing.join(', ')}. Fix the ids first (or nodeOverrides in project.config.json).`);
    process.exit(1);
  }
  const before = current.components;
  // The project's Figma file may have copies with new IDs; the snapshot keeps the base IDs.
  const after = Object.fromEntries(Object.entries(result.components).map(([id, value]) => [project.baseNode(id), value]));
  for (const id of new Set([...Object.keys(before), ...Object.keys(after)])) {
    if (JSON.stringify(before[id]) !== JSON.stringify(after[id])) console.log(`${id} ${after[id]?.name ?? before[id].name}: changed`);
  }
  const snapshot = {
    source: { fileKey: project.fileKey, exported: new Date().toISOString().slice(0, 10), note: current.source.note },
    components: after,
  };
  writeFileSync(SNAPSHOT, `${JSON.stringify(snapshot, null, 2)}\n`);
  console.log(`Saved ${Object.keys(after).length} components. Run npm run check:specs.`);
} else {
  console.log('Usage: node scripts/figma-components.mjs script [ids…] | save <file>');
}
