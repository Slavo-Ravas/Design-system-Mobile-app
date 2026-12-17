// Builds docs/components.json from the specs: every component as data, for agents and documentation tools.
// The shape follows the Design System Documentation Schema (DSDS) where it has a field for a fact: `entries` lists the
// whole system, `traits` the allowed values, `definitions` with `context: "keyboard"` the keys, `guidelines` the rules
// with their `level` and `checkedBy`, `refs` the alternatives. Run `npm run build:docs` after changing a spec.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { notInSystem, partsOf, PKG, readSpecs } from './specs.mjs';

const OUT = `${PKG}docs/components.json`;
const bullets = (text = '') => text.split('\n').filter((l) => l.startsWith('- ')).map((l) => l.slice(2));
const cells = (line) => line.split(/(?<!\\)\|/).slice(1, -1).map((c) => c.trim().replace(/\\\|/g, '|'));
const code = (cell) => cell.replace(/^`(.*)`$/, '$1');
const id = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Props, and the allowed values with what each is for, of every component a spec describes. */
function parts(spec) {
  const out = [];
  let current;
  let list;
  const start = (name) => out.push((current = { name, props: [], traits: [], figmaTraits: [] }));
  start(spec.meta.name);
  for (const line of spec.sections['Variants & props'].split('\n')) {
    const name = line.match(/^`([A-Z]\w+)`$/)?.[1];
    const head = line.match(/^Allowed values of (Figma )?([^:]+): (.+)\.$/);
    const value = line.match(/^- `([^`]+)` — (.+)$/);
    if (name) {
      if (name !== current.name) start(name);
    } else if (/^\| `\w+` \|/.test(line)) {
      const [prop, type, fallback, figma, notes] = cells(line);
      current.props.push({ name: code(prop), type: code(type), default: fallback === 'required' ? null : code(fallback), required: fallback === 'required', figma: figma === 'none' ? null : figma, notes: notes || null });
    }
    if (head) {
      list = { kind: 'enum', [head[1] ? 'figmaProperty' : 'prop']: head[2], values: [] };
      (head[1] ? current.figmaTraits : current.traits).push(list);
    } else if (value && list) list.values.push({ id: value[1], description: value[2] });
    else list = undefined;
  }
  const forbidden = spec.sections['Variants & props'].match(/^Do NOT use: (.+?) — they don't exist\.$/m)?.[1];
  if (forbidden) out[0].doesNotExist = [...forbidden.matchAll(/`"?([^`"]+)"?`/g)].map((m) => m[1]);
  return out.filter((part) => part.props.length || part.name === spec.meta.name);
}

/** Rules with their strength and what checks them. */
function guidelines(spec) {
  const out = [];
  for (const section of ['Accessibility', 'Agent rules']) {
    for (const rule of bullets(spec.sections[section])) {
      const level = rule.match(/^(MUST NOT|MUST|SHOULD NOT|SHOULD|MAY) /)?.[1];
      if (!level) continue;
      const check = rule.match(/ Checked by: (.+)\.$/)?.[1] ?? '';
      const automated = /TypeScript|test `|lint|check-specs/.test(check);
      const checkedBy = automated ? 'automated' : /a11y-check/.test(check) ? 'assisted' : 'manual';
      const checks = [...check.matchAll(/`([^`]+)`/g)].map((m) => m[1]).concat(/TypeScript/.test(check) ? ['TypeScript'] : []);
      out.push({ id: `${id(spec.meta.name)}-${out.length + 1}`, section: section === 'Agent rules' ? 'usage' : 'accessibility', level, text: rule.replace(/ Checked by: .+$/, ''), checkedBy, checks, checkedByText: check });
    }
  }
  for (const rule of bullets(spec.sections['Invalid combinations'])) {
    const [combo, why] = rule.split(' — MUST NOT be used together: ');
    if (why) out.push({ id: `${id(spec.meta.name)}-${out.length + 1}`, section: 'combination', level: 'MUST NOT', text: `${combo}: ${why}`, checkedBy: 'manual', checks: [], checkedByText: 'review (by hand)' });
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

/** Token classes the component's code uses, from tokens/tokens.json. */
const TOKENS = (() => {
  const names = new Map();
  (function walk(node, path) {
    for (const [key, value] of Object.entries(node)) {
      if (key.startsWith('$') || typeof value !== 'object') continue;
      if ('$value' in value) {
        const cls = value.$extensions?.['com.vacuumlabs.mobile-ui']?.class;
        if (cls) names.set(cls.replace(/^(bg|text|border|ring)-/, ''), { token: path.concat(key).join('.'), color: path[0] === 'color', cls });
      } else walk(value, path.concat(key));
    }
  })(JSON.parse(readFileSync(`${PKG}tokens/tokens.json`, 'utf8')), []);
  return names;
})();
function tokensOf(folder) {
  const dir = `${PKG}src/components/${folder}`;
  const source = readdirSync(dir)
    .filter((f) => f.endsWith('.tsx') && !/\.(test|stories)\.tsx$/.test(f))
    .map((f) => readFileSync(`${dir}/${f}`, 'utf8'))
    .join('\n');
  const used = new Set();
  const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  for (const [name, { cls, color }] of TOKENS) {
    const pattern = color ? `(?:bg|text|border|ring|fill|stroke)-${escape(name)}` : escape(cls);
    for (const [match] of source.matchAll(new RegExp(`(?<![\\w-])${pattern}(?![\\w-])`, 'g'))) used.add(match);
  }
  return [...used].sort();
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
      tokens: tokensOf(spec.folder),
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

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(OUT, buildComponentsJson());
  writeFileSync(LLMS, buildLlms());
}
