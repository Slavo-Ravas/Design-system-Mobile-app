// Builds docs/components.json from the specs: every component as data, for agents and documentation tools.
// The shape follows the Design System Documentation Schema (DSDS) where it has a field for a fact: `entries` lists the
// whole system, `traits` the allowed values, `definitions` with `context: "keyboard"` the keys, `guidelines` the rules
// with their `level` and `checkedBy`, `refs` the alternatives. Run `npm run build:docs` after changing a spec.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { notInSystem, partsOf, PKG, readProps, readSpecs } from './specs.mjs';

const OUT = `${PKG}docs/components.json`;
const bullets = (text = '') => text.split('\n').filter((l) => l.startsWith('- ')).map((l) => l.slice(2));
const cells = (line) => line.split(/(?<!\\)\|/).slice(1, -1).map((c) => c.trim().replace(/\\\|/g, '|'));
const code = (cell) => cell.replace(/^`(.*)`$/, '$1');
const id = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Props, and the allowed values with what each is for and its Figma value, of every component a spec describes. */
function parts(spec) {
  const lists = readProps(spec);
  const out = [];
  let current;
  const start = (name) => out.push((current = { name, props: [], traits: [], figmaTraits: [] }));
  start(spec.meta.name);
  for (const line of spec.sections['Variants & props'].split('\n')) {
    const name = line.match(/^`([A-Z]\w+)`$/)?.[1];
    if (name && name !== current.name) start(name);
    const row = cells(line);
    if (row.length === 5 && /^`\w+`$/.test(row[0]) && /^`.*`$/.test(row[1])) {
      const [prop, type, fallback, figma, notes] = row;
      current.props.push({ name: code(prop), type: code(type), default: fallback === 'required' ? null : code(fallback), required: fallback === 'required', figma: figma === 'none' ? null : figma, notes: notes || null });
    }
  }
  for (const part of out) {
    for (const [key, list] of lists.get(part.name)?.lists ?? []) {
      const figma = key.startsWith('Figma ');
      const values = list.values.map((value, i) => ({ id: value, description: list.meanings[i], ...(figma ? {} : { figma: list.figma[i] }) }));
      (figma ? part.figmaTraits : part.traits).push({ kind: 'enum', [figma ? 'figmaProperty' : 'prop']: figma ? key.slice(6) : key, values });
    }
  }
  const forbidden = spec.sections['Variants & props'].match(/^Do NOT use: (.+?) — they don't exist\.$/m)?.[1];
  if (forbidden) out[0].doesNotExist = [...forbidden.matchAll(/`"?([^`"]+)"?`/g)].map((m) => m[1]);
  return out.filter((part) => part.props.length || part.name === spec.meta.name);
}

/** Rules with their strength and what checks them (DSDS `level`, `checkedBy` and `checks`). */
function guidelines(spec) {
  const out = [];
  const add = (section, level, text, check) => {
    const [, checkedBy = 'manual', how = ''] = check.match(/^(automated|assisted|manual) \((.+)\)$/) ?? [];
    const checks = [...how.matchAll(/`([^`]+)`/g)].map((m) => m[1]).filter((c) => c !== 'npm run check').concat(/TypeScript/.test(how) ? ['TypeScript'] : []);
    out.push({ id: `${id(spec.meta.name)}-${out.length + 1}`, section, level, text, checkedBy, checks, how });
  };
  for (const section of ['Accessibility', 'Agent rules']) {
    for (const rule of bullets(spec.sections[section])) {
      const level = rule.match(/^(MUST NOT|MUST|SHOULD NOT|SHOULD|MAY) /)?.[1];
      if (level) add(section === 'Agent rules' ? 'usage' : 'accessibility', level, rule.replace(/ Checked by: .+$/, ''), rule.match(/ Checked by: (.+)\.$/)?.[1] ?? '');
    }
  }
  for (const rule of bullets(spec.sections['Invalid combinations'])) {
    const [combo, rest] = rule.split(' — MUST NOT be used together: ');
    if (rest) add('combination', 'MUST NOT', `${combo}: ${rest.replace(/ Checked by: .+$/, '')}`, rest.match(/ Checked by: (.+)\.$/)?.[1] ?? '');
  }
  return out;
}

/** Keys and system input, one entry per key. */
function keyboard(spec) {
  const text = spec.sections['Keyboard and system input'];
  const keys = text.split('\n').filter((l) => l.startsWith('| ') && !l.startsWith('| Key or input')).map(cells).map(([key, action]) => ({ key, action }));
  const note = text.split('\n').filter((l) => l.trim() && !l.startsWith('|')).join(' ');
  return { context: 'keyboard', takesInput: keys.length > 0, note: note || null, keys };
}

/** Tokens of tokens/tokens.json: name, class and purpose. */
const TOKENS = (() => {
  const list = [];
  (function walk(node, path) {
    for (const [key, value] of Object.entries(node)) {
      if (key.startsWith('$') || typeof value !== 'object' || Array.isArray(value)) continue;
      const cls = value.$extensions?.['com.vacuumlabs.mobile-ui']?.class;
      if (cls) list.push({ token: path.concat(key).join('.'), cls, color: path[0] === 'color', purpose: value.$description ?? '' });
      else walk(value, path.concat(key));
    }
  })(JSON.parse(readFileSync(`${PKG}tokens/tokens.json`, 'utf8')), []);
  return list;
})();

/** Tokens the component's code uses, with the class as written there. */
export function tokensOf(folder) {
  const dir = `${PKG}src/components/${folder}`;
  const source = readdirSync(dir)
    .filter((f) => f.endsWith('.tsx') && !/\.(test|stories)\.tsx$/.test(f))
    .map((f) => readFileSync(`${dir}/${f}`, 'utf8'))
    .join('\n');
  const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const used = new Map();
  for (const { token, cls, color, purpose } of TOKENS) {
    const pattern = color ? `(?:bg|text|border|ring|fill|stroke)-${escape(cls.replace(/^(bg|text|border|ring)-/, ''))}` : escape(cls);
    const classes = [...new Set([...source.matchAll(new RegExp(`(?<![\\w-])${pattern}(?![\\w-])`, 'g'))].map((m) => m[0]))].sort();
    if (classes.length) used.set(token, { token, classes, purpose });
  }
  return [...used.values()];
}

/** The "Tokens used" section of a spec, made from the code. */
export function tokensSection(folder) {
  const tokens = tokensOf(folder);
  const intro = 'Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).';
  if (!tokens.length) return `${intro}\n\nNo tokens of its own: it takes its look from the components inside it or from the screen.`;
  const rows = tokens.map(({ token, classes, purpose }) => `| \`${token}\` | ${classes.map((c) => `\`${c}\``).join(', ')} | ${purpose} |`);
  return `${intro}\n\n| Token | Class in code | Purpose |\n|---|---|---|\n${rows.join('\n')}`;
}

export function buildComponentsJson() {
  const { specs } = readSpecs();
  const components = specs.map((spec) => {
    const { meta, sections, path } = spec;
    const related = sections.Related ?? '';
    return {
      kind: 'component',
      id: id(meta.name),
      name: meta.name,
      group: meta.group,
      import: meta.import,
      spec: path,
      specVersion: Number(meta['spec-version']),
      figmaNode: meta['figma-node'] === 'none' ? null : meta['figma-node'],
      aliases: meta.aliases.split(', ').filter(Boolean),
      purpose: sections.Purpose,
      guidelinesWhenToUse: bullets(sections['When to use']),
      guidelinesWhenNotToUse: bullets(sections['When NOT to use']),
      parts: parts(spec),
      definitions: [keyboard(spec)],
      guidelines: guidelines(spec),
      refs: {
        alternatives: [...related.matchAll(/^- Use (\w+) instead when (.+?)\.?$/gm)].map(([, name, when]) => ({ rel: 'alternatives', component: name, when })),
        notInSystem: notInSystem(spec),
      },
      tokens: tokensOf(spec.folder).map(({ token, classes }) => ({ token, classes, source: `packages/mobile-ui/tokens/tokens.json#${token}` })),
    };
  });
  const entries = specs.flatMap((spec) => [...new Set([spec.meta.name, ...partsOf(spec)])]);
  const system = {
    $comment: 'Generated from the component specs by scripts/build-components-json.mjs. Do not edit. Field names follow DSDS 0.20 where it has one.',
    kind: 'system',
    name: '@vacuumlabs/mobile-ui',
    platform: 'React Native (iOS and Android)',
    complete: true,
    rule: 'These entries are the whole system. A name that is not in entries is not a component: say so first, then suggest one from notInSystem or entries.',
    entries,
    notInSystem: specs.flatMap((spec) => notInSystem(spec).names.map((name) => ({ name, use: notInSystem(spec).use.replace(/\.$/, ''), spec: spec.meta.name }))),
    checkedBy: {
      automated: 'TypeScript, a test, a lint rule (`mobile-ui/…`) or `scripts/check-specs.mjs`; all run in `npm run check`.',
      assisted: 'The screen-reader check `node scripts/a11y-check.mjs` finds it on every screen of the app; a person confirms it.',
      manual: 'Review by hand.',
    },
    tokens: { readable: 'packages/mobile-ui/docs/tokens.md', data: 'packages/mobile-ui/tokens/tokens.json', format: 'W3C Design Tokens (DTCG)' },
    components,
  };
  return `${JSON.stringify(system, null, 2)}\n`;
}

/** llms.txt at the root of the repository: where an agent or a crawler starts, with a link to every spec. */
const LLMS = `${PKG}../../llms.txt`;
export function buildLlms() {
  const { specs } = readSpecs();
  const lib = 'packages/mobile-ui';
  const out = [
    '# VL Mobile Kit (@vacuumlabs/mobile-ui)',
    '',
    '> React Native component library for iOS and Android apps, linked component by component to a Figma library. The',
    `> system has exactly the ${specs.length} components below and the parts named in their specs; any other name is not in it.`,
    '',
    '<!-- Generated by packages/mobile-ui/scripts/build-components-json.mjs (npm run build:docs). Do not edit. -->',
    '',
    '## Start here',
    `- [Component index](${lib}/docs/components.md): every component, what it is for, its spec, and names that do not exist`,
    `- [Components as data](${lib}/docs/components.json): props, types, defaults, allowed values, keyboard and system input, rules with how they are checked (DSDS-shaped JSON)`,
    `- [Tokens](${lib}/docs/tokens.md): every colour, size, radius and shadow class with its purpose, light and dark value`,
    `- [Tokens as data](${lib}/tokens/tokens.json): the same tokens in the W3C Design Tokens (DTCG) format`,
    '- [Agent instructions](CLAUDE.md): how to use the library, styling rules, which component for which job',
    '- [Prototyping guide](DESIGN_SYSTEM.md): component choice, behaviour rules and screen recipes',
    '- [Design rules](docs/design-rules/default.md): the rules every new screen follows, with IDs',
    '',
    '## Component specs',
  ];
  for (const spec of specs) out.push(`- [${spec.meta.name}](${lib}/${spec.path}): ${spec.sections.Purpose}`);
  return `${out.join('\n')}\n`;
}

export const componentsJsonIsCurrent = () =>
  existsSync(OUT) && readFileSync(OUT, 'utf8') === buildComponentsJson() && existsSync(LLMS) && readFileSync(LLMS, 'utf8') === buildLlms();

/** Writes "## Tokens used" into every spec, just before "## Content". */
function writeTokenSections() {
  for (const { folder, path } of readSpecs().specs) {
    const file = PKG + path;
    const text = readFileSync(file, 'utf8');
    const section = `## Tokens used\n${tokensSection(folder)}\n\n`;
    const next = /\n## Tokens used\n/.test(text) ? text.replace(/## Tokens used\n[\s\S]*?\n(?=## )/, section) : text.replace('\n## Content\n', `\n${section}## Content\n`);
    if (next !== text) writeFileSync(file, next);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeTokenSections();
  writeFileSync(OUT, buildComponentsJson());
  writeFileSync(LLMS, buildLlms());
}
