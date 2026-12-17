// Builds the Figma component descriptions from the specs. The spec is the source of truth: Figma gets a short
// summary and a documentation link to the spec on GitHub.
//   node scripts/figma-docs.mjs          writes docs/figma-descriptions.json (also part of `npm run build:docs`)
//   node scripts/figma-docs.mjs script             prints code for the Figma tool `use_figma` that sets every
//                                                  documentation link and compares every description with the specs by
//                                                  hash. It returns the nodes whose text differs (`textDiffers`). Small.
//   node scripts/figma-docs.mjs script <ids…>      prints code that writes the full text and link of those nodes, in
//   node scripts/figma-docs.mjs script <ids…> --part 2   parts under the 50 KB limit of use_figma (the first line says
//                                                  which part of how many)
// In a fresh duplicate of the base file only the links differ, so the first call is all it takes.
// Writing into Figma needs a yes from the owner. Log every write in docs/figma-changes.md.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { loadProject } from './project.mjs';
import { partsOf, PKG, readSpecs } from './specs.mjs';

const OUT = `${PKG}docs/figma-descriptions.json`;
const project = loadProject();
const REPO = project.repoFileUrl('packages/mobile-ui/');
/** Longer text does not fit the Figma panel well. Not a Figma limit. */
const MAX = 750;
/** use_figma takes at most 50 KB of code; the texts of one part stay well below it. */
const LIMIT = 45_000;
/** Hash of a description, the same one the Figma code computes. */
const hash = (s) => {
  let x = 2166136261;
  for (let i = 0; i < s.length; i++) {
    x ^= s.charCodeAt(i);
    x = Math.imul(x, 16777619);
  }
  return (x >>> 0).toString(36);
};
/** Figma stores these as HTML entities when they are set through the plugin API. */
const UNSAFE = /[<>"'&]/;

const bullets = (text = '') =>
  text.split('\n').filter((line) => line.startsWith('- ')).map((line) => line.slice(2).replace(/\s*Checked by: .*$/, ''));
/** Plain text for the Figma panel: no backticks, tags, quotes or trailing full stop. */
const plain = (text) =>
  text
    .replace(/`/g, '')
    .replace(/<\/?([^<>]*)>/g, '$1 ')
    .replace(/(\w)'(\w)/g, '$1’$2')
    .replace(/["']/g, '')
    .replace(/&/g, 'and')
    .replace(/→/g, '-')
    .replace(/ {2,}/g, ' ')
    .replace(/ ([;,.])/g, '$1')
    .replace(/\.$/, '')
    .trim();
/** Names of the components, which keep their capital letter. */
const NAMES = new Set(readSpecs().specs.flatMap(partsOf));
/** "A filter" → "a filter", but keep "Item", "ActionItem" and "Alert.alert". */
const lower = (text) => {
  const word = text.match(/^[A-Z][a-z]*\b(?![.\w])/)?.[0];
  return word && !NAMES.has(word) ? text[0].toLowerCase() + text.slice(1) : text;
};

/** Code Connect templates: node, component and import path. */
export function templates(dir) {
  return readdirSync(`${PKG}${dir}`, { recursive: true })
    .filter((file) => String(file).endsWith('.figma.ts'))
    .sort()
    .map((file) => {
      const text = readFileSync(`${PKG}${dir}/${file}`, 'utf8');
      return {
        folder: String(file).split('/')[0],
        node: text.match(/node-id=([\d-]+)/)[1].replace('-', ':'),
        component: text.match(/^\/\/ component=(\w+)/m)[1],
        from: text.match(/from '(@vacuumlabs\/mobile-ui[^']*)'/)[1],
      };
    });
}

function describe({ meta, sections }, component, from) {
  const notFor = bullets(sections['When NOT to use']).map(plain).map(lower);
  const rules = bullets(sections['Agent rules']).map(plain);
  for (let keep = notFor.length; keep >= 1; keep--) {
    const lines = [
      `${plain(sections.Purpose.split('\n')[0])}.`,
      `Use for: ${bullets(sections['When to use']).slice(0, 2).map(plain).map(lower).join('; ')}.`,
      `Not for: ${notFor.slice(0, keep).join('; ')}.`,
      `Code: ${component} from ${from}${component === meta.name ? '' : `, part of ${meta.name}`}.`,
      `Rules: ${rules.slice(0, 2).join('. ')}.`,
      `Full spec (v${meta['spec-version']}) via the documentation link.`,
    ];
    const text = lines.join('\n');
    if (text.length <= MAX || keep === 1) return text;
  }
}

function iconSets() {
  const readme = readFileSync(`${PKG}src/icon-sets/README.md`, 'utf8');
  const use = plain(readme.match(/\*\*Use them for\*\* (.+)/)[1]);
  const notFor = plain(readme.match(/\*\*Do not use them for\*\* (.+)/)[1]);
  return templates('src/icon-sets').map(({ node, component, from }) => ({
    node,
    name: component,
    description: [
      'A colored picture from an icon set, not a general icon.',
      `Use for: ${use}.`,
      `Not for: ${notFor}.`,
      `Code: ${component} from ${from}. The large sets have their own import path to keep the app small.`,
      'Full spec via the documentation link.',
    ].join('\n'),
    documentationLink: `${REPO}src/icon-sets/README.md`,
  }));
}

export function buildDescriptions() {
  const { specs } = readSpecs();
  const all = templates('src/components');
  const entries = [];
  const problems = [];
  for (const spec of specs) {
    const link = `${REPO}${spec.path}`;
    for (const { node, component, from } of all.filter((t) => t.folder === spec.folder)) {
      if (entries.some((entry) => entry.node === node)) continue;
      entries.push({ node, name: component, specVersion: Number(spec.meta['spec-version']), description: describe(spec, component, from), documentationLink: link });
    }
  }
  entries.push(...iconSets());
  for (const { node, name, description } of entries) {
    if (UNSAFE.test(description)) problems.push(`${name} (${node}): the Figma description has < > " ' or &`);
    if (description.length > MAX) problems.push(`${name} (${node}): the Figma description has ${description.length} characters, at most ${MAX}`);
  }
  return { entries: entries.sort((a, b) => a.node.localeCompare(b.node, 'en', { numeric: true })), problems };
}

const json = (entries) =>
  `${JSON.stringify({ note: 'Generated from the specs by scripts/figma-docs.mjs. Do not edit.', descriptions: entries }, null, 2)}\n`;

/** True when docs/figma-descriptions.json matches the specs. */
export function descriptionsAreCurrent() {
  try {
    return readFileSync(OUT, 'utf8') === json(buildDescriptions().entries);
  } catch {
    return false;
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { entries, problems } = buildDescriptions();
  if (problems.length) {
    console.error(problems.join('\n'));
    process.exit(1);
  }
  if (process.argv[2] === 'script') {
    const args = process.argv.slice(3);
    const partAt = args.indexOf('--part');
    const part = partAt < 0 ? 1 : Number(args[partAt + 1]);
    // Node IDs as separate arguments or in one, separated by spaces or commas.
    const ids = args.filter((_, i) => partAt < 0 || (i !== partAt && i !== partAt + 1)).flatMap((arg) => arg.split(/[\s,]+/)).filter((id) => /^\d+:\d+$/.test(id));
    if (!ids.length) {
      // Links for every node, and a hash of the text it should have. Texts are not sent.
      const prefix = REPO;
      const data = entries.map(({ node, description, documentationLink }) => [project.projectNode(node), hash(description), documentationLink.slice(prefix.length)]);
      console.log(`const prefix = ${JSON.stringify(prefix)};
const entries = ${JSON.stringify(data)};
const h = ${hash.toString()};
const missing = [], textDiffers = [];
let links = 0;
for (const [id, textHash, path] of entries) {
  const node = await figma.getNodeByIdAsync(id);
  if (!node) { missing.push(id); continue; }
  if (h(node.description) !== textHash) textDiffers.push(id);
  if (!node.documentationLinks[0] || node.documentationLinks[0].uri !== prefix + path) { node.documentationLinks = [{ uri: prefix + path }]; links++; }
}
return { links, textDiffers, missing };`);
    } else {
      const wanted = entries.filter(({ node }) => ids.includes(project.projectNode(node)) || ids.includes(node));
      const parts = [[]];
      let size = 0;
      for (const { node, description, documentationLink } of wanted) {
        const item = [project.projectNode(node), description, documentationLink];
        const length = JSON.stringify(item).length;
        if (size + length > LIMIT && parts.at(-1).length) {
          parts.push([]);
          size = 0;
        }
        parts.at(-1).push(item);
        size += length;
      }
      if (!(part >= 1 && part <= parts.length)) {
        console.error(`There are ${parts.length} parts; --part must be 1 to ${parts.length}.`);
        process.exit(1);
      }
      console.log(`// Part ${part} of ${parts.length}${part < parts.length ? `: then run the next with --part ${part + 1}` : ''}.
const entries = ${JSON.stringify(parts[part - 1])};
const missing = [];
let written = 0;
for (const [id, description, link] of entries) {
  const node = await figma.getNodeByIdAsync(id);
  if (!node) { missing.push(id); continue; }
  node.description = description;
  node.documentationLinks = [{ uri: link }];
  written++;
}
return { written, missing };`);
    }
  } else {
    writeFileSync(OUT, json(entries));
    console.log(`Wrote ${entries.length} Figma descriptions to docs/figma-descriptions.json.`);
  }
}
