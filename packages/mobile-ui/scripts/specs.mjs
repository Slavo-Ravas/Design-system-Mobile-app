// Reads the component specs: every src/components/<name>/README.md that starts with frontmatter.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const PKG = fileURLToPath(new URL('..', import.meta.url));
const COMPONENTS = `${PKG}src/components/`;

export function readSpecs() {
  const specs = [];
  const pending = [];
  for (const folder of readdirSync(COMPONENTS).sort()) {
    const path = `src/components/${folder}/README.md`;
    if (!existsSync(PKG + path)) continue;
    const text = readFileSync(PKG + path, 'utf8');
    const front = text.match(/^---\n([\s\S]*?)\n---\n/);
    if (!front) {
      pending.push({ folder, path });
      continue;
    }
    const meta = {};
    for (const line of front[1].split('\n')) {
      const [, key, value] = line.match(/^([\w-]+): (.*)$/) ?? [];
      if (key) meta[key] = value.replace(/^"(.*)"$/, '$1');
    }
    const sections = {};
    for (const part of text.slice(front[0].length).split(/^## /m).slice(1)) {
      const end = part.indexOf('\n');
      sections[part.slice(0, end).trim()] = part.slice(end + 1).trim();
    }
    specs.push({ folder, path, meta, sections, text });
  }
  return { specs, pending };
}

/** Names after "Not in this system:" and what to use for them. */
export function notInSystem(spec) {
  const [, names = '', use = ''] = (spec.sections.Related ?? '').match(/^Not in this system: (.+?) — (.+)$/m) ?? [];
  return { names: [...names.matchAll(/`(\w+)`/g)].map((m) => m[1]), use };
}

/** Components a spec describes, from its `import` line. */
export const partsOf = (spec) => spec.meta.import.match(/\{([^}]*)\}/)[1].split(',').map((part) => part.trim());

/**
 * Props tables and "Allowed values" tables of "Variants & props", by component. A line with only `Name` starts the
 * next one. A list is the line "Allowed values of <prop>: a, b." and a table under it with one row per value: code
 * values (| Value | Meaning | Figma value |) or Figma values (| Figma value | In code |).
 */
export function readProps(spec) {
  const components = new Map();
  const start = (name) => components.set(name, { rows: new Map(), lists: new Map() }).get(name);
  let current = start(spec.meta.name);
  let list;
  for (const line of spec.sections['Variants & props'].split('\n')) {
    const name = line.match(/^`([A-Z]\w+)`$/)?.[1];
    const row = line.match(/^\| `(\w+)` \| `(.*?)` \|/);
    const head = line.match(/^Allowed values of (Figma )?([^:]+): (.+)\.$/);
    const value = line.match(/^\| `([^`]+)` \| (.+?) \|(?: (.+) \|)?$/);
    if (head) {
      list = { inline: head[3].split(', '), values: [], meanings: [], figma: [] };
      current.lists.set((head[1] ?? '') + head[2], list);
      continue;
    }
    if (list && (line === '' || /^\| (Value|Figma value) \|/.test(line) || /^\|---/.test(line))) continue;
    if (list && value) {
      list.values.push(value[1]);
      list.meanings.push(value[2]);
      list.figma.push(value[3] && value[3] !== 'none' ? [...value[3].matchAll(/`([^`]+)`/g)].map((m) => m[1]) : []);
      continue;
    }
    list = undefined;
    if (name) current = start(name);
    else if (row) current.rows.set(row[1], row[2].replace(/\\\|/g, '|'));
  }
  return components;
}
