// Builds the component catalogue of the Figma library guidelines (docs/figma-guidelines/components.md at the
// repository root) from the specs and the Figma snapshot (docs/figma-components.json). The other guideline files are
// written by hand; this script only checks the total size. Part of `npm run build:docs`; `npm run check` fails when
// the catalogue is out of date or the folder is too large.
// Uploading to Figma is done by a person (Library → Manage guidelines), see docs/figma-guidelines/README.md.
import { Buffer } from 'node:buffer';
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { templates } from './figma-docs.mjs';
import { PKG, readSpecs } from './specs.mjs';

const DIR = `${PKG}../../docs/figma-guidelines/`;
const OUT = `${DIR}components.md`;
const GROUPS = ['Actions', 'Forms', 'Navigation', 'Content', 'Feedback', 'Charts', 'Setup'];
/** Figma recommends all guideline files together under 100 KB. */
export const MAX_TOTAL_BYTES = 100 * 1024;

const bullets = (text = '') =>
  text
    .split('\n')
    .filter((line) => line.startsWith('- '))
    .map((line) => line.slice(2).replace(/\s*Checked by: .*$/, '').replace(/\.$/, '').trim());

function properties({ variants, props }) {
  const list = [...props];
  for (const [key, values] of Object.entries(variants)) list.push(`${key}=${values.join('/')}`);
  return list.join('; ');
}

function entry(spec, figma, nodes) {
  const { meta, sections } = spec;
  const lines = [`### ${meta.name}`];
  const where = nodes.map(({ node, component }) => `\`${figma[node].name}\` (${node}${component !== meta.name ? `, code \`${component}\`` : ''})`);
  lines.push(`Figma ${where.length ? where.join(', ') : 'none'} · code \`${meta.name}\`${meta.aliases ? ` · Also called: ${meta.aliases}` : ''}`);
  lines.push('', sections.Purpose.replace(/\n/g, ' '), '');
  lines.push(`- **Use for:** ${bullets(sections['When to use']).join('; ')}.`);
  lines.push(`- **Not for:** ${bullets(sections['When NOT to use']).join('; ')}.`);
  for (const { node } of nodes) {
    const text = properties(figma[node]);
    if (text) lines.push(`- **${figma[node].name} properties:** ${text}.`);
  }
  lines.push(`- **Rules:** ${bullets(sections['Agent rules']).join('. ')}.`);
  return lines.join('\n');
}

export function buildGuidelines() {
  const figma = JSON.parse(readFileSync(`${PKG}docs/figma-components.json`, 'utf8')).components;
  const { specs } = readSpecs();
  const all = templates('src/components');
  const problems = [];
  const parts = [
    '# Components',
    '',
    'Generated from the component specs in the code repository. Do not edit by hand.',
    'Each entry: the Figma component to insert, when to use it, what to use instead, its properties and its rules.',
    'Always insert an instance of the library component. Never draw a control from frames and text.',
    'Choose between similar components with the tables in behavior.md.',
  ];
  for (const spec of specs) if (!GROUPS.includes(spec.meta.group)) problems.push(`${spec.meta.name}: group "${spec.meta.group}" is not in scripts/figma-guidelines.mjs`);
  for (const group of GROUPS) {
    const inGroup = specs.filter((spec) => spec.meta.group === group);
    if (!inGroup.length) continue;
    parts.push('', `## ${group}`);
    for (const spec of inGroup) {
      const nodes = all.filter((t, i, list) => t.folder === spec.folder && list.findIndex((o) => o.node === t.node) === i);
      for (const { node } of nodes) if (!figma[node]) problems.push(`${spec.meta.name}: node ${node} is missing in docs/figma-components.json`);
      if (nodes.every(({ node }) => figma[node])) parts.push('', entry(spec, figma, nodes));
    }
  }
  const icons = templates('src/icon-sets').map(({ node, component, from }) => `- \`${figma[node]?.name ?? node}\` (${node}) → \`${component}\` from \`${from}\``);
  parts.push('', '## Icon sets', '', 'Coloured pictures, not general icons. General icons are Lucide (page 🔴 Icons).', ...icons);
  return { problems, text: `${parts.join('\n')}\n` };
}

/** Size of every uploaded guideline file; `extra` replaces a file's content. */
export function totalBytes(extra = {}) {
  let total = 0;
  for (const file of readdirSync(DIR)) {
    if (file === 'README.md' || !file.endsWith('.md')) continue;
    total += file in extra ? Buffer.byteLength(extra[file]) : statSync(DIR + file).size;
  }
  return total;
}

/** Problems of the guidelines: out of date, too large. */
export function guidelineProblems() {
  const { problems, text } = buildGuidelines();
  if (problems.length) return problems;
  if (!existsSync(OUT) || readFileSync(OUT, 'utf8') !== text) return ['docs/figma-guidelines/components.md is out of date. Run `npm run build:docs`.'];
  const total = totalBytes();
  if (total > MAX_TOTAL_BYTES) return [`docs/figma-guidelines is ${Math.round(total / 1024)} KB, at most ${MAX_TOTAL_BYTES / 1024} KB`];
  return [];
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { problems, text } = buildGuidelines();
  if (problems.length) {
    console.error(problems.join('\n'));
    process.exit(1);
  }
  writeFileSync(OUT, text);
  console.log(`components.md ${Math.round(Buffer.byteLength(text) / 1024)} KB · all guidelines ${Math.round(totalBytes() / 1024)} KB`);
}
