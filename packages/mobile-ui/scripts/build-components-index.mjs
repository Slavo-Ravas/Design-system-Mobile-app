// Builds docs/components.md from the specs. Run `npm run build:docs` after changing a spec.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { loadProject } from './project.mjs';
import { notInSystem, partsOf, PKG, readSpecs } from './specs.mjs';

const OUT = `${PKG}docs/components.md`;
const GROUPS = ['Setup', 'Actions', 'Forms', 'Navigation', 'Content', 'Feedback', 'Charts'];
const project = loadProject();

export function buildIndex() {
  const { specs } = readSpecs();
  const count = specs.reduce((n, spec) => n + new Set([spec.meta.name, ...partsOf(spec)]).size, 0);
  const out = [
    '# Component index',
    '',
    '<!-- Generated from the component specs by scripts/build-components-index.mjs. Do not edit. -->',
    '',
    'Every component of `@vacuumlabs/mobile-ui`: what it is for and where its **spec** is. **Agents:** find the component here,',
    'then read its spec before using it. The spec has the props, variants, states, accessibility, correct and incorrect',
    'examples and the rules. Do not invent props or variants that the spec does not list.',
    '',
    `**This list is complete: the system has exactly these ${count} components (the ${specs.length} in bold and the parts named`,
    'with them), plus the icon sets.** A component that is not on this page does not exist. Say so instead of guessing,',
    'and pick an existing one: the names agents most often guess are in [Names that do not exist](#names-that-do-not-exist).',
    '',
    `Import from \`@vacuumlabs/mobile-ui\`. Figma file: [${project.name}](${project.figmaFile}).`,
    'Tokens (colours, radius, type, shadows, each with its purpose): the readable table [tokens.md](tokens.md) with the',
    'class names, and the same as data in [tokens.json](../tokens/tokens.json) (W3C format). Which component to pick for',
    'which job: the "Choosing" table in `CLAUDE.md` and the design rules in `docs/design-rules/` (`project.config.json` says which file applies).',
    'The same index as data, with every prop, allowed value, key and rule: [components.json](components.json).',
    '',
  ];
  for (const group of GROUPS) {
    const rows = specs.filter((s) => s.meta.group === group);
    if (!rows.length) continue;
    out.push(`## ${group}`, '', '| Component | Purpose | Also called | Spec | Figma |', '|---|---|---|---|---|');
    for (const spec of rows) {
      const { meta, sections, path } = spec;
      const parts = partsOf(spec).filter((p) => p !== meta.name);
      const name = `**${meta.name}**${parts.map((p) => ` + \`${p}\``).join('')}`;
      const node = meta['figma-node'];
      out.push(`| ${name} | ${sections.Purpose} | ${meta.aliases} | [spec](../${path}) | ${node === 'none' ? 'none' : `[${node}](${project.figmaNodeUrl(node)})`} |`);
    }
    out.push('');
  }
  out.push(
    '## Icon sets',
    '',
    '`Flag`, `PaymentIcon`, `CryptoIcon`, `BrandIcon` and `StoreBadge` have their own import paths. See [icon sets](../src/icon-sets/README.md).',
    '',
  );
  out.push(
    '## Names that do not exist',
    '',
    'None of these is a component of `@vacuumlabs/mobile-ui`. Do not import them; use the component on the right.',
    'A name that is neither here nor in the tables above is not in the system either. When a question is about such a',
    'component (its props, or how it compares with another one), answer first that **it is not in this system**; only then',
    'suggest the closest existing component.',
    '',
    '| Does not exist | Instead | Spec |',
    '|---|---|---|',
  );
  for (const spec of specs) {
    const { names, use } = notInSystem(spec);
    if (names.length) out.push(`| ${names.map((n) => `\`${n}\``).join(', ')} | ${use.replace(/\.$/, '')} | [spec](../${spec.path}) |`);
  }
  return `${out.join('\n')}\n`;
}

export const indexIsCurrent = () => existsSync(OUT) && readFileSync(OUT, 'utf8') === buildIndex();

if (process.argv[1] === fileURLToPath(import.meta.url)) writeFileSync(OUT, buildIndex());
