// Compares the snapshot of the Figma variables with the Figma file. Reads only, never writes to Figma.
//   node scripts/figma-tokens.mjs script            prints the code to run with the Figma tool `use_figma`
//   node scripts/figma-tokens.mjs merge <file.json> writes what that code returned into the snapshot
// The code returns nothing but "same: true" when Figma has not changed, so the check is cheap.
import { readFileSync, writeFileSync } from 'node:fs';
import { loadProject } from './project.mjs';

const SNAPSHOT = new URL('../tokens/figma-variables.json', import.meta.url);
const figma = JSON.parse(readFileSync(SNAPSHOT, 'utf8'));
const GROUPS = ['color', 'theme', 'primitive'];

/** Compares values, not which variable they come through. Runs here and inside Figma, so it must not use anything from outside. */
function fingerprint(group) {
  const text = Object.keys(group).sort().map((name) => {
    const v = group[name];
    return `${name}=${typeof v === 'object' ? `${v.light}|${v.dark}` : v}`;
  }).join('\n');
  let a = 0x811c9dc5;
  let b = 5381;
  for (let i = 0; i < text.length; i++) {
    a = Math.imul(a ^ text.charCodeAt(i), 0x01000193) >>> 0;
    b = (Math.imul(b, 33) + text.charCodeAt(i)) >>> 0;
  }
  return `${Object.keys(group).length}-${a.toString(16)}-${b.toString(16)}`;
}

const [command, file] = process.argv.slice(2);
if (command === 'script') {
  const known = Object.fromEntries(GROUPS.map((name) => [name, fingerprint(figma[name])]));
  console.log(`// Figma file ${loadProject().fileKey}. Reads only.
const known = ${JSON.stringify(known)};
${fingerprint.toString()}
${readFileSync(new URL('figma-tokens.template.js', import.meta.url), 'utf8')}`);
} else if (command === 'merge' && file) {
  const pulled = JSON.parse(readFileSync(file, 'utf8'));
  if (pulled.same) {
    console.log('Nothing changed in Figma.');
  } else {
    for (const name of GROUPS) {
      const next = pulled[name];
      if (!next) continue;
      // Keeps the order of the snapshot, so the diff shows only real changes.
      const before = figma[name];
      const order = [...Object.keys(before).filter((key) => key in next), ...Object.keys(next).filter((key) => !(key in before))];
      for (const key of Object.keys(before)) if (!(key in next)) console.log(`- ${key}`);
      for (const key of order) {
        if (!(key in before)) console.log(`+ ${key}`);
        else if (fingerprint({ key: before[key] }) !== fingerprint({ key: next[key] })) console.log(`~ ${key}: ${JSON.stringify(before[key])} → ${JSON.stringify(next[key])}`);
      }
      figma[name] = Object.fromEntries(order.map((key) => [key, next[key]]));
    }
    figma.source.exported = new Date().toISOString().slice(0, 10);
    figma.source.fileKey = loadProject().fileKey;
    writeFileSync(SNAPSHOT, `${JSON.stringify(figma, null, 2)}\n`);
    console.log('Snapshot updated. Now run npm run build:theme.');
  }
} else {
  console.error('Usage: figma-tokens.mjs script | merge <file.json>');
  process.exit(1);
}
