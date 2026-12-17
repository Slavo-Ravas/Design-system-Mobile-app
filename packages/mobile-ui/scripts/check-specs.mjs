// Fails when a component spec disagrees with the code or Figma, or is not in the agreed format.
// Part of `npm run check`.
import { readdirSync, readFileSync } from 'node:fs';
import ts from 'typescript';

import lintPlugin from '../eslint/index.js';

import { indexIsCurrent } from './build-components-index.mjs';
import { componentsJsonIsCurrent, tokensSection } from './build-components-json.mjs';
import { buildDescriptions, descriptionsAreCurrent } from './figma-docs.mjs';
import { checkRules, unknownRuleIds } from './design-rules.mjs';
import { fingerprintProblems } from './figma-fingerprints.mjs';
import { nodesAreCurrent } from './figma-nodes.mjs';
import { guidelineProblems } from './figma-guidelines.mjs';
import { notInSystem, partsOf, PKG, readProps, readSpecs } from './specs.mjs';

const SECTIONS = [
  'Purpose', 'When to use', 'When NOT to use', 'Anatomy', 'Variants & props', 'Invalid combinations', 'Behavior',
  'Touch', 'Accessibility', 'Keyboard and system input', 'Tokens used', 'Content', 'Examples', 'Agent rules', 'Related',
];
const FIELDS = ['name', 'import', 'group', 'figma-node', 'aliases', 'spec-version'];
// The words of DSDS `checkedBy`, then what runs: "automated (TypeScript …)", "assisted (…)" or "manual (review by hand)".
const CHECKERS = /^(automated|assisted|manual) \(.+\)$/;
const INTRO = '> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist:';
const LINT_RULES = new Set(Object.keys(lintPlugin.rules));
const KEYBOARD_TABLE = '| Key or input | What it does |\n|---|---|\n|';

// ---------- The code ----------
const { config } = ts.readConfigFile(`${PKG}tsconfig.json`, ts.sys.readFile);
const { options } = ts.parseJsonConfigFileContent(config, ts.sys, PKG);
const program = ts.createProgram([`${PKG}src/index.ts`], options);
const checker = program.getTypeChecker();
const index = program.getSourceFile(`${PKG}src/index.ts`);
const exported = new Map(checker.getExportsOfModule(checker.getSymbolAtLocation(index)).map((s) => [s.name, s]));

/** name → { values: allowed texts, own: declared in this library } */
function propsOf(name) {
  const symbol = exported.get(name);
  const signature = symbol && checker.getTypeOfSymbolAtLocation(symbol, index).getCallSignatures()[0];
  if (!signature) return null;
  const param = signature.parameters[0];
  if (!param) return new Map();
  const type = checker.getTypeOfSymbolAtLocation(param, index);
  const props = new Map();
  for (const member of type.isUnion() ? type.types : [type]) {
    for (const prop of checker.getPropertiesOfType(member)) {
      const propType = checker.getTypeOfSymbolAtLocation(prop, index);
      const entry = props.get(prop.name) ?? { values: new Set(), own: false };
      for (const t of propType.isUnion() ? propType.types : [propType]) if (t.isStringLiteral() || t.isNumberLiteral()) entry.values.add(String(t.value));
      entry.own ||= (prop.declarations ?? []).some((d) => !d.getSourceFile().fileName.includes('node_modules'));
      props.set(prop.name, entry);
    }
  }
  return props;
}

// ---------- The specs ----------
const bullets = (text = '') => text.split('\n').filter((l) => l.startsWith('- ')).map((l) => l.slice(2));
const same = (a, b) => a.length === b.length && [...a].sort().join('|') === [...b].sort().join('|');
const plain = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

/** Fixed values in a type: `'a' | 'b'` or `1 | 2`. Those inside an object or `Omit<…>` do not count. */
const literals = (type) => (/^\{|</.test(type) ? [] : /^\d+( \| \d+)*$/.test(type) ? type.split(' | ') : [...type.matchAll(/'([^']*)'/g)].map((m) => m[1]));

const figma = JSON.parse(readFileSync(`${PKG}docs/figma-components.json`, 'utf8')).components;
/** Figma nodes of one component, from its Code Connect files. */
function nodesOf(folder, name) {
  const path = `${PKG}src/components/${folder}`;
  return readdirSync(path)
    .filter((file) => file.endsWith('.figma.ts'))
    .map((file) => readFileSync(`${path}/${file}`, 'utf8'))
    .filter((text) => text.includes(`// component=${name}\n`))
    .map((text) => text.match(/node-id=([\d-]+)/)[1].replace('-', ':'));
}

/** Parts of React Native that examples may use. */
const NATIVE = new Set(['View', 'Image', 'ScrollView', 'FlashList', 'Stack']);
const { specs, pending } = readSpecs();
const problems = [];

for (const spec of specs) {
  const { meta, sections, path } = spec;
  const say = (message) => problems.push(`${path}: ${message}`);
  const missing = [...FIELDS.filter((f) => !meta[f]), ...SECTIONS.filter((s) => !sections[s])];
  if (missing.length) {
    say(`missing ${missing.join(', ')}`);
    continue;
  }

  // Props and values against the types.
  const components = readProps(spec);
  for (const [name, { rows, lists }] of components) {
    if (meta.family === 'true' && name === meta.name) continue;
    const props = propsOf(name);
    if (!props) {
      say(`${name} is not a component of the library`);
      continue;
    }
    for (const [prop, { own }] of props) if (own && !rows.has(prop)) say(`${name} has the prop "${prop}", the spec does not list it`);
    for (const [prop, type] of rows) {
      const code = props.get(prop);
      if (!code) {
        say(`${name} has no prop "${prop}"`);
        continue;
      }
      const values = literals(type);
      if (!same(values, [...code.values])) say(`${name}.${prop} accepts ${[...code.values].join(', ') || 'no fixed values'}, the spec says ${values.join(', ') || 'none'}`);
      if (values.length && !same(values, lists.get(prop)?.values ?? [])) say(`"Allowed values of ${prop}" must describe ${values.join(', ')}`);
    }
    for (const [prop, { inline, values }] of lists) {
      if (inline.join() !== values.join()) say(`"Allowed values of ${prop}" names other values than its table`);
      if (!prop.startsWith('Figma ') && !rows.has(prop)) say(`"Allowed values of ${prop}" has no row in the table`);
    }
  }

  // The plain summary that opens the section.
  const main = components.get(meta.name);
  const family = meta.family === 'true';
  const variants = main.lists.get('variant')?.inline.join(', ');
  const sizes = main.lists.get('size')?.inline.join(', ');
  const opening = `Variants: ${variants ?? 'none'}.${sizes ? `\nSizes: ${sizes}.` : ''}`;
  if (!family && !sections['Variants & props'].startsWith(opening)) say(`"Variants & props" must open with: ${opening}`);

  // "Do NOT use" names must really not exist.
  const forbidden = sections['Variants & props'].match(/^Do NOT use: (.+)$/m)?.[1] ?? '';
  const known = propsOf(meta.name);
  for (const [, name] of forbidden.matchAll(/`(\w+)`/g)) if (known?.has(name)) say(`"Do NOT use" names the prop "${name}", but it exists`);
  for (const [, value] of forbidden.matchAll(/`"([^"]+)"`/g)) {
    if ([...main.rows.keys()].some((p) => known?.get(p)?.values.has(value))) say(`"Do NOT use" names the value "${value}", but it exists`);
  }

  // Every variant property of Figma is explained, by a prop with the same values or by its own list.
  for (const [name, { lists }] of components) {
    const variants = {};
    for (const id of nodesOf(spec.folder, name)) {
      if (!figma[id]) say(`Figma node ${id} is not in docs/figma-components.json`);
      for (const [property, values] of Object.entries(figma[id]?.variants ?? {})) variants[property] = [...new Set([...(variants[property] ?? []), ...values])];
    }
    for (const [property, values] of Object.entries(variants)) {
      const list = [...lists].find(([prop]) => plain(prop) === plain(property))?.[1];
      if (list && same(list.values.map(plain), values.map(plain))) continue;
      if (list && same([...new Set(list.figma.flat())], values)) continue;
      if (!same(lists.get(`Figma ${property}`)?.values ?? [], values)) say(`${name}: "Allowed values of Figma ${property}" must describe ${values.join(', ')}`);
    }
    for (const list of lists.keys()) if (list.startsWith('Figma ') && !variants[list.slice(6)]) say(`${name}: Figma has no variant property "${list.slice(6)}"`);
  }
  if (meta['figma-node'] !== 'none' && !figma[meta['figma-node']]) say(`Figma node ${meta['figma-node']} is not in docs/figma-components.json`);
  for (const part of partsOf(spec)) if (!components.has(part)) say(`${part} is imported, but has no table`);

  // Wording.
  for (const section of ['Accessibility', 'Agent rules']) {
    for (const rule of bullets(sections[section]).filter((r) => section === 'Agent rules' || /^[A-Z]{2}/.test(r))) {
      if (!/^(MUST|MUST NOT|SHOULD|SHOULD NOT|MAY) /.test(rule)) say(`"${section}" rule must start with MUST, SHOULD or MAY: ${rule}`);
      const check = rule.match(/Checked by: (.+)\.$/)?.[1];
      if (!CHECKERS.test(check ?? '')) say(`"${section}" rule must end with "Checked by: …": ${rule}`);
      for (const [, lint] of (check ?? '').matchAll(/lint `mobile-ui\/([\w-]+)`/g)) if (!LINT_RULES.has(lint)) say(`there is no lint rule mobile-ui/${lint}`);
      const test = check?.match(/test `([\w.-]+)`/)?.[1];
      if (test && !readdirSync(`${PKG}src/components/${spec.folder}`).includes(test)) say(`there is no test ${test}`);
    }
  }
  if (!spec.text.includes(INTRO)) say('must open with the line that only the indexed components exist (copy it from button/README.md)');
  if (sections['Tokens used'] !== tokensSection(spec.folder)) say('"Tokens used" is out of date. Run `npm run build:docs`.');
  // Keys and system input, one row per key, or a plain sentence that there are none.
  const keyboard = sections['Keyboard and system input'];
  if (!keyboard.startsWith('Takes no keyboard input') && !keyboard.startsWith(KEYBOARD_TABLE)) {
    say('"Keyboard and system input" must start with "Takes no keyboard input…" or the table "| Key or input | What it does |"');
  }
  if (!sections['Invalid combinations'].startsWith('None')) {
    for (const rule of bullets(sections['Invalid combinations'])) {
      if (!rule.includes(' — MUST NOT be used together: ')) say(`write "… — MUST NOT be used together: why": ${rule}`);
      if (!CHECKERS.test(rule.match(/Checked by: (.+)\.$/)?.[1] ?? '')) say(`"Invalid combinations" rule must end with "Checked by: …": ${rule}`);
    }
  }
  for (const name of notInSystem(spec).names) if (exported.has(name)) say(`"Not in this system" names ${name}, but it exists`);
  for (const [, name] of sections.Related.matchAll(/^- Use (\w+) instead when/gm)) if (!exported.has(name)) say(`"Use instead" names ${name}, which does not exist`);

  // Correct examples may only use real props and values.
  const correct = sections.Examples.match(/### Correct\n```tsx\n([\s\S]*?)```/)?.[1];
  if (!correct || !/### Incorrect\n```tsx\n[\s\S]*?\/\/ WHY: /.test(sections.Examples)) say('"Examples" needs "### Correct" and "### Incorrect" with "// WHY: …"');
  const example = ts.createSourceFile('example.tsx', `<>${correct}</>`, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  if (example.parseDiagnostics.length) say('the correct example does not parse');
  (function visit(element) {
    if (ts.isJsxOpeningElement(element) || ts.isJsxSelfClosingElement(element)) {
      const tag = element.tagName.getText(example);
      const props = propsOf(tag);
      if (!props && !NATIVE.has(tag)) say(`the correct example uses ${tag}, which is not in the library`);
      for (const attribute of element.attributes.properties) {
        if (!props || !ts.isJsxAttribute(attribute) || attribute.name.text === 'key') continue;
        const prop = props.get(attribute.name.text);
        const value = attribute.initializer && ts.isStringLiteral(attribute.initializer) ? attribute.initializer.text : undefined;
        if (!prop) say(`the correct example gives ${tag} the prop "${attribute.name.text}", which does not exist`);
        else if (value !== undefined && prop.values.size && !prop.values.has(value)) say(`the correct example uses ${tag} ${attribute.name.text}="${value}", which does not exist`);
      }
    }
    ts.forEachChild(element, visit);
  })(example);
}

// One guessed name must lead to one answer.
const owners = new Map();
for (const spec of specs) {
  for (const name of notInSystem(spec).names) {
    if (owners.has(name)) problems.push(`"${name}" is under "Not in this system" of both ${owners.get(name)} and ${spec.meta.name}`);
    owners.set(name, spec.meta.name);
  }
}
for (const { path } of pending) problems.push(`${path}: has no frontmatter, so it is not a spec`);

// Code Connect reads Figma properties by name and value. A renamed one in Figma silently shows nothing.
for (const dir of ['src/components', 'src/icon-sets']) {
  const files = readdirSync(`${PKG}${dir}`, { recursive: true }).filter((file) => String(file).endsWith('.figma.ts'));
  for (const file of files) {
    const path = `${dir}/${file}`;
    const text = readFileSync(`${PKG}${path}`, 'utf8');
    const id = text.match(/node-id=([\d-]+)/)?.[1].replace('-', ':');
    const node = figma[id];
    if (!node) {
      problems.push(`${path}: Figma node ${id} is not in docs/figma-components.json`);
      continue;
    }
    const source = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true);
    const visit = (call) => {
      const method = ts.isCallExpression(call) && ts.isPropertyAccessExpression(call.expression) ? call.expression.name.text : '';
      const [property, map] = method ? call.arguments : [];
      if (property && ts.isStringLiteral(property)) {
        const name = property.text;
        const reads = ['getEnum', 'getPropertyValue', 'getBoolean', 'getString', 'getInstanceSwap'].includes(method);
        if (reads && !(name in node.variants) && !node.props.includes(name)) problems.push(`${path}: ${node.name} has no property "${name}" in Figma`);
        const values = node.variants[name] ?? [];
        if (method === 'getEnum' && map && ts.isObjectLiteralExpression(map) && !values[0]?.endsWith('options)')) {
          for (const entry of map.properties) {
            if (entry.name && !values.includes(entry.name.text)) problems.push(`${path}: "${name}" of ${node.name} has no value "${entry.name.text}" in Figma`);
          }
        }
      }
      ts.forEachChild(call, visit);
    };
    visit(source);
  }
}
// Every component belongs to one spec.
const covered = new Set(specs.flatMap(partsOf));
for (const [name, symbol] of exported) {
  const source = (symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol).declarations?.[0];
  if (source && ts.isFunctionDeclaration(source) && source.getSourceFile().fileName.includes('/src/components/') && !covered.has(name)) problems.push(`${name} has no spec`);
}
problems.push(...buildDescriptions().problems);
problems.push(...checkRules().problems);
for (const file of ['DESIGN_SYSTEM.md', 'docs/templates.md', 'docs/figma-guidelines/layout.md']) {
  const unknown = unknownRuleIds(readFileSync(`${PKG}../../${file}`, 'utf8'));
  if (unknown.length) problems.push(`${file} names rules that do not exist: ${unknown.join(', ')}`);
}
if (!problems.length && !nodesAreCurrent()) problems.push('docs/figma-nodes.json is out of date. Run `npm run build:docs`.');
if (!problems.length) problems.push(...fingerprintProblems());
if (!problems.length && !indexIsCurrent()) problems.push('docs/components.md is out of date. Run `npm run build:docs`.');
if (!problems.length && !componentsJsonIsCurrent()) problems.push('docs/components.json or llms.txt is out of date. Run `npm run build:docs`.');
if (!problems.length && !descriptionsAreCurrent()) problems.push('docs/figma-descriptions.json is out of date. Run `npm run build:docs`.');
if (!problems.length) problems.push(...guidelineProblems());

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`${specs.length} specs of ${covered.size} components match the code and Figma. ${checkRules().rules.length} design rules, Figma guidelines up to date.`);
