// Builds docs/components.md from the specs. Run `npm run build:docs` after changing a spec.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { notInSystem, partsOf, PKG, readSpecs } from './specs.mjs';

const OUT = `${PKG}docs/components.md`;
const GROUPS = ['Setup', 'Actions', 'Forms', 'Navigation', 'Content', 'Feedback', 'Charts'];
const FIGMA = 'https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=';

export function buildIndex() {
  const { specs } = readSpecs();
  const out = [
    '# Component index',
    '',
    '<!-- Generated from the component specs by scripts/build-components-index.mjs. Do not edit. -->',
    '',
    'Find the component here, then read its spec before using it. Do not invent props or variants that the spec does not list.',
    'Import from `@vacuumlabs/mobile-ui`. A component that is not on this page does not exist: say so and pick an existing one.',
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
      out.push(`| ${name} | ${sections.Purpose} | ${meta.aliases} | [spec](../${path}) | ${node === 'none' ? 'none' : `[${node}](${FIGMA}${node.replace(':', '-')})`} |`);
    }
    out.push('');
  }
  out.push(
    '## Icon sets',
    '',
    '`Flag`, `PaymentIcon`, `CryptoIcon`, `BrandIcon` and `StoreBadge` have their own import paths. See [icon sets](../src/icon-sets/README.md).',
    '',
  );
  out.push('## Names that do not exist', '', '| Does not exist | Instead |', '|---|---|');
  for (const spec of specs) {
    const { names, use } = notInSystem(spec);
    if (names.length) out.push(`| ${names.map((n) => `\`${n}\``).join(', ')} | ${use.replace(/\.$/, '')} |`);
  }
  return `${out.join('\n')}\n`;
}

export const indexIsCurrent = () => existsSync(OUT) && readFileSync(OUT, 'utf8') === buildIndex();

if (process.argv[1] === fileURLToPath(import.meta.url)) writeFileSync(OUT, buildIndex());
