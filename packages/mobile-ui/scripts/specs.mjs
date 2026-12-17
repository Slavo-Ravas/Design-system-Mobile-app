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
    specs.push({ folder, path, meta, sections });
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
