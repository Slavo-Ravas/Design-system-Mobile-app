#!/usr/bin/env node
// Finds which Figma components a designer changed, so `sync-from-figma` only updates those in code, and checks that a
// duplicated Figma file (a new project) kept every component the code is mapped to. The same tool as in the web
// library.
//
// docs/figma-fingerprints.json stores a fingerprint of every component that has a Code Connect template
// (docs/figma-nodes.json), taken when code and Figma last matched: "<structure hash>/<properties hash>". The
// structure hash covers every variant (fixed sizes, auto layout, radius, the variables and styles used, children);
// the properties hash covers the component properties (variants, booleans, text, instance swaps). It records
// variable NAMES, not values, so theme changes don't show up here: they go through scripts/figma-tokens.mjs.
//
//   node scripts/figma-fingerprints.mjs --script > fp.js     print the use_figma script (read-only). It embeds the
//                                                            stored hashes and returns only what differs, so the
//                                                            result is small: save it to a file as is
//   node scripts/figma-fingerprints.mjs --compare <result>   list components changed since the last sync, and
//                                                            those missing in the Figma file
//   node scripts/figma-fingerprints.mjs --save <result>      store the result as the new baseline (after code was
//                                                            updated to match Figma)
//   node scripts/figma-fingerprints.mjs --check              every Code Connect component has a fingerprint
//   node scripts/figma-fingerprints.mjs --detail <name> > d.js   use_figma script returning the lines one
//                                                            component's hash is built from. Run it on the base
//                                                            file and on the project's file, then
//   node scripts/figma-fingerprints.mjs --diff <base> <project>  print what differs (- base, + project)
//
// Components absent from a result's `hashes` are unchanged (the script leaves them out). Node IDs go through
// project.config.json → nodeOverrides, so the script reads the project's own file.

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { figmaNodes } from './figma-nodes.mjs';
import { loadProject } from './project.mjs';

const PKG = join(dirname(fileURLToPath(import.meta.url)), '..');
const STORE = join(PKG, 'docs/figma-fingerprints.json');
const TEMPLATE = join(PKG, 'scripts/figma-fingerprints.template.js');

/** Every component with a Code Connect template, with its node in the project's file. */
export function components() {
  const { projectNode } = loadProject();
  return Object.fromEntries(Object.entries(figmaNodes()).map(([name, node]) => [name, projectNode(node)]));
}

export const loadStore = () => (existsSync(STORE) ? JSON.parse(readFileSync(STORE, 'utf8')).components : {});

function readResult(file) {
  if (!file || !existsSync(file)) throw new Error('pass the JSON file the use_figma script returned');
  const result = JSON.parse(readFileSync(file, 'utf8'));
  if (!result.hashes) throw new Error(`${file} is not a fingerprint result`);
  return result;
}

/** Differences between the stored baseline and a fresh result. */
export function compare(stored, result) {
  const report = { changed: [], added: [], notChecked: [], missingInFigma: result.missing ?? [] };
  for (const [name, now] of Object.entries(result.hashes)) {
    const before = stored[name];
    if (!before) report.added.push(name);
    else if (before !== now) {
      const [bs, bp] = before.split('/');
      const [ns, np] = now.split('/');
      report.changed.push({ name, structure: bs !== ns, properties: bp !== np });
    }
  }
  const listed = components();
  for (const name of Object.keys(stored)) if (!(name in listed)) report.notChecked.push(name);
  return report;
}

/** The use_figma script: every component (or only `detail`), with the stored hashes to compare against. */
export function script(detail) {
  return readFileSync(TEMPLATE, 'utf8')
    .replace('const COMPONENTS = __COMPONENTS__', `const COMPONENTS = ${JSON.stringify(components())}`)
    .replace('const BASE = __BASE__', `const BASE = ${JSON.stringify(loadStore())}`)
    .replace('const DETAIL = __DETAIL__', `const DETAIL = ${JSON.stringify(detail)}`);
}

/** Lines only in a (-) or only in b (+) of two --detail results, each prefixed with its variant. */
export function diff(a, b) {
  const lines = (x) =>
    x.text.split('\n\n').flatMap((block) => {
      const [first, ...rest] = block.split('\n');
      const variant = first.match(/"(.*?)"/)?.[1] ?? '?';
      return [first, ...rest].map((l) => `[${variant}] ${l.trim()}`);
    });
  const minus = (x, y) => {
    const left = new Map();
    for (const l of y) left.set(l, (left.get(l) ?? 0) + 1);
    return x.filter((l) => (left.get(l) ? (left.set(l, left.get(l) - 1), false) : true));
  };
  const [la, lb] = [lines(a), lines(b)];
  const out = [];
  if (a.properties !== b.properties) out.push(`- properties ${a.properties}`, `+ properties ${b.properties}`);
  out.push(...minus(la, lb).map((l) => `- ${l}`), ...minus(lb, la).map((l) => `+ ${l}`));
  return out.join('\n');
}

/** Problems for `npm run check`: a Code Connect component without a fingerprint, or a stale one. */
export function fingerprintProblems() {
  const want = Object.keys(figmaNodes());
  const have = loadStore();
  const missing = want.filter((n) => !(n in have));
  const extra = Object.keys(have).filter((n) => !want.includes(n));
  if (!missing.length && !extra.length) return [];
  return [
    `docs/figma-fingerprints.json is out of date (no fingerprint: ${missing.join(', ') || '—'}; stale: ${extra.join(', ') || '—'}). ` +
      'Run `node scripts/figma-fingerprints.mjs --script` with use_figma and --save the result.',
  ];
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const args = process.argv.slice(2);
  const arg = (flag) => args[args.indexOf(flag) + 1];

  if (args.includes('--check')) {
    const problems = fingerprintProblems();
    if (problems.length) {
      console.error(problems.join('\n'));
      process.exit(1);
    }
    console.log(`OK: fingerprints of ${Object.keys(loadStore()).length} components`);
  } else if (args.includes('--script')) {
    process.stdout.write(script(null));
  } else if (args.includes('--detail')) {
    const name = arg('--detail');
    if (!(name in components())) throw new Error(`${name} has no Code Connect template (names as in docs/figma-nodes.json)`);
    process.stdout.write(script(name));
  } else if (args.includes('--diff')) {
    const [a, b] = [arg('--diff'), args[args.indexOf('--diff') + 2]].map((f) => JSON.parse(readFileSync(f, 'utf8')));
    console.log(diff(a, b) || 'No difference.');
  } else if (args.includes('--compare')) {
    const result = readResult(arg('--compare'));
    const report = compare(loadStore(), result);
    const none = !report.changed.length && !report.added.length && !report.missingInFigma.length;
    if (none) console.log(`No component changed in Figma since the last sync (${result.unchanged + Object.keys(result.hashes).length} checked).`);
    for (const c of report.changed) {
      const what = [c.structure && 'design', c.properties && 'component properties (update the spec, props and Code Connect)'];
      console.log(`CHANGED ${c.name}: ${what.filter(Boolean).join(' + ')}`);
    }
    for (const n of report.added) console.log(`NEW ${n} (no stored fingerprint yet)`);
    for (const n of report.missingInFigma) {
      console.log(`MISSING IN FIGMA ${n} (node deleted or replaced: map it in project.config.json → nodeOverrides, or fix the Code Connect template)`);
    }
    for (const n of report.notChecked) console.log(`NOT CHECKED ${n} (no longer has a Code Connect template?)`);
    if (report.missingInFigma.length) process.exit(1);
  } else if (args.includes('--save')) {
    const result = readResult(arg('--save'));
    if (result.missing?.length) throw new Error(`can't save: missing in Figma: ${result.missing.join(', ')}`);
    const stored = loadStore();
    const listed = components();
    const merged = { ...Object.fromEntries(Object.entries(stored).filter(([n]) => n in listed)), ...result.hashes };
    const sorted = Object.fromEntries(Object.entries(merged).sort(([a], [b]) => a.localeCompare(b)));
    const store = {
      $comment: 'Generated by scripts/figma-fingerprints.mjs: fingerprints of the Figma components when code last matched them.',
      components: sorted,
    };
    writeFileSync(STORE, `${JSON.stringify(store, null, 1)}\n`);
    const propsChanged = Object.keys(result.components ?? {}).filter((n) => stored[n]);
    console.log(`Saved fingerprints of ${Object.keys(sorted).length} components (${Object.keys(result.hashes).length} new or changed).`);
    if (propsChanged.length) {
      console.log(`Properties changed in ${propsChanged.join(', ')}: refresh docs/figma-components.json with scripts/figma-components.mjs.`);
    }
  } else {
    console.error('Use --script, --compare <file>, --save <file>, --check, --detail <name> or --diff <a> <b>. See the header of this file.');
    process.exit(1);
  }
}
