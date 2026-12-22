// The project this copy of the mobile design system belongs to, read from /project.config.json.
//
// Every project starts as a copy of the base repository and a duplicate of the base Figma file. Duplicating keeps
// every node ID, so the Code Connect templates (*.figma.ts) keep pointing at the BASE file and are never rewritten:
// figma.config.json maps the base file to the project's through `documentUrlSubstitutions`. That way pulling updates
// from the base does not conflict.
//
//   node scripts/project.mjs          updates figma.config.json and apps/mobile/app.json from project.config.json, and
//                                     trims a pasted Figma link in project.config.json (?node-id=…, ?m=auto&t=…)
//   node scripts/project.mjs --check  fails when project.config.json is invalid or those files are out of date
//
// nodeOverrides (optional): { "<base node ID>": "<project node ID>" } for a component the project's Figma file got
// after it was duplicated (copied in from the base library, which gives it a new ID). Scripts that read or write
// Figma use the project's ID; the snapshots and specs keep the base ID.
//
// The two answers of the new-project skill (optional, true or false; missing = not asked yet, skills then ask):
//   theme.restyle             the project restyles the Figma library
//   designRules.ownTemplates  the project has, or will have, its own screen templates. designRules.source stays
//                             "default" until the design-rules skill has the project's rules approved.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { PKG } from './specs.mjs';

export const ROOT = `${PKG}../../`;
const CONFIG = `${ROOT}project.config.json`;
const FIGMA_CONFIG = `${PKG}figma.config.json`;
const APP_JSON = `${ROOT}apps/mobile/app.json`;

/** The Figma file the Code Connect templates were written against. Never changes. */
export const BASE_FIGMA_FILE = 'https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library';

const FIGMA_FILE = /^https:\/\/www\.figma\.com\/design\/([0-9a-zA-Z]{22,128})\/[^/?#]+$/;
const NODE = /^\d+:\d+$/;

/** Reads and checks project.config.json. A pasted Figma link with ?node-id=… is accepted and trimmed. */
export function loadProject() {
  const raw = JSON.parse(readFileSync(CONFIG, 'utf8'));
  const errors = [];
  const figmaFile = String(raw.figmaFile ?? '').split(/[?#]/)[0].replace(/\/$/, '');
  const fileKey = figmaFile.match(FIGMA_FILE)?.[1];
  if (!fileKey) errors.push(`figmaFile must look like https://www.figma.com/design/<key>/<name>, got "${raw.figmaFile}"`);
  const repo = String(raw.repo ?? '').replace(/\/$/, '');
  if (!/^https:\/\/github\.com\/[^/]+\/[^/]+$/.test(repo)) errors.push(`repo must look like https://github.com/<owner>/<name>, got "${raw.repo}"`);
  if (!raw.name) errors.push('name is missing');
  const app = raw.app ?? {};
  if (!app.name) errors.push('app.name is missing');
  if (!/^[a-z0-9-]+$/.test(app.slug ?? '')) errors.push(`app.slug must be lowercase letters, digits and dashes, got "${app.slug}"`);
  if (!/^[a-z][a-z0-9]*$/.test(app.scheme ?? '')) errors.push(`app.scheme must be lowercase letters and digits, got "${app.scheme}"`);
  if (!/^[a-z][a-z0-9]*(\.[a-z][a-z0-9]*){2,}$/.test(app.bundleId ?? '')) errors.push(`app.bundleId must look like com.client.app (lowercase, no dashes), got "${app.bundleId}"`);
  const rules = raw.designRules?.source ?? 'default';
  if (!['default', 'project'].includes(rules)) errors.push(`designRules.source must be "default" or "project", got "${rules}"`);
  const restyle = raw.theme?.restyle ?? null;
  if (restyle !== null && typeof restyle !== 'boolean') errors.push(`theme.restyle must be true or false, got "${restyle}"`);
  const ownTemplates = raw.designRules?.ownTemplates ?? null;
  if (ownTemplates !== null && typeof ownTemplates !== 'boolean') errors.push(`designRules.ownTemplates must be true or false, got "${ownTemplates}"`);
  const nodeOverrides = raw.nodeOverrides ?? {};
  for (const [from, to] of Object.entries(nodeOverrides)) {
    if (!NODE.test(from) || !NODE.test(String(to))) errors.push(`nodeOverrides: "${from}": "${to}" must map node IDs like "12:34"`);
  }
  if (errors.length) throw new Error(`project.config.json: ${errors.join('; ')}`);
  const branch = raw.branch || 'main';
  const back = Object.fromEntries(Object.entries(nodeOverrides).map(([from, to]) => [to, from]));
  return {
    name: raw.name,
    figmaFile,
    fileKey,
    isBase: figmaFile === BASE_FIGMA_FILE,
    repo,
    branch,
    app,
    designRules: rules,
    /** The two answers of the new-project skill: true, false or null (not asked yet). */
    restyle,
    ownTemplates,
    nodeOverrides,
    /** The node's ID in the project's Figma file (a base ID, or its override). */
    projectNode: (id) => nodeOverrides[id] ?? id,
    /** The base ID of a node read from the project's Figma file. */
    baseNode: (id) => back[id] ?? id,
    /** Link to a node ("12:34", a base ID) in the project's Figma file. */
    figmaNodeUrl: (id) => `${figmaFile}?node-id=${(nodeOverrides[id] ?? id).replace(':', '-')}`,
    /** Link to a file of the project's repository on GitHub. */
    repoFileUrl: (path) => `${repo}/blob/${branch}/${path}`,
  };
}

/** figma.config.json with the substitutions for this project (none for the base file). */
export function figmaConfig(project = loadProject()) {
  const config = JSON.parse(readFileSync(FIGMA_CONFIG, 'utf8'));
  const codeConnect = { ...config.codeConnect };
  delete codeConnect.documentUrlSubstitutions;
  const subs = {};
  // Longer keys are applied first, so a node's own substitution wins over the file's.
  for (const [from, to] of Object.entries(project.nodeOverrides)) {
    subs[`${BASE_FIGMA_FILE}?node-id=${from.replace(':', '-')}`] = `${project.figmaFile}?node-id=${to.replace(':', '-')}`;
  }
  if (!project.isBase) subs[BASE_FIGMA_FILE] = project.figmaFile;
  if (Object.keys(subs).length) codeConnect.documentUrlSubstitutions = subs;
  return `${JSON.stringify({ ...config, codeConnect }, null, 2)}\n`;
}

/** project.config.json with the Figma link trimmed to the file (no query, no trailing slash). The rest stays as written. */
export function configJson(project = loadProject()) {
  const text = readFileSync(CONFIG, 'utf8');
  const raw = JSON.parse(text).figmaFile;
  return raw === project.figmaFile ? text : text.replace(`"figmaFile": ${JSON.stringify(raw)}`, `"figmaFile": ${JSON.stringify(project.figmaFile)}`);
}

/** apps/mobile/app.json with the project's app name and IDs. Only these values change, the layout stays. */
export function appJson(project = loadProject()) {
  const { name, slug, scheme, bundleId } = project.app;
  return readFileSync(APP_JSON, 'utf8')
    .replace(/("expo": \{\s*"name": )"[^"]*"/, `$1${JSON.stringify(name)}`)
    .replace(/("slug": )"[^"]*"/, `$1${JSON.stringify(slug)}`)
    .replace(/("scheme": )"[^"]*"/, `$1${JSON.stringify(scheme)}`)
    .replace(/("bundleIdentifier": )"[^"]*"/, `$1${JSON.stringify(bundleId)}`)
    .replace(/("package": )"[^"]*"/, `$1${JSON.stringify(bundleId)}`);
}

/** Code Connect substitutes plain text, so an override "1:2" would also rewrite "1:23". Refuse those. */
export function overrideClashes(project = loadProject()) {
  const nodes = readdirSync(`${PKG}src`, { recursive: true })
    .filter((file) => String(file).endsWith('.figma.ts'))
    .flatMap((file) => [...readFileSync(`${PKG}src/${file}`, 'utf8').matchAll(/node-id=(\d+-\d+)/g)].map((match) => match[1]));
  const clashes = [];
  for (const from of Object.keys(project.nodeOverrides)) {
    const id = from.replace(':', '-');
    if (!nodes.includes(id)) clashes.push(`nodeOverrides: ${from} is not the node of any Code Connect template`);
    for (const other of new Set(nodes)) {
      if (other !== id && other.startsWith(id) && /^\d/.test(other.slice(id.length))) clashes.push(`nodeOverrides: ${from} is the start of node ${other.replace('-', ':')}, which Code Connect would rewrite too`);
    }
  }
  return clashes;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const project = loadProject();
  const files = [
    [CONFIG, configJson(project), 'project.config.json'],
    [FIGMA_CONFIG, figmaConfig(project), 'packages/mobile-ui/figma.config.json'],
    [APP_JSON, appJson(project), 'apps/mobile/app.json'],
  ];
  if (process.argv.includes('--check')) {
    const problems = overrideClashes(project);
    for (const [path, text, name] of files) {
      if (readFileSync(path, 'utf8') === text) continue;
      const what = path === CONFIG ? 'project.config.json: figmaFile has a query or a slash at the end' : `${name} does not match project.config.json`;
      problems.push(`${what}. Run: node packages/mobile-ui/scripts/project.mjs`);
    }
    if (problems.length) {
      console.error(problems.join('\n'));
      process.exit(1);
    }
    const answer = (value) => (value === null ? 'not asked yet' : value ? 'yes' : 'no');
    const answers = project.isBase ? '' : ` Restyle: ${answer(project.restyle)}. Own templates: ${answer(project.ownTemplates)}.`;
    console.log(`Project "${project.name}": ${project.isBase ? 'the base Figma file' : `Figma file ${project.fileKey}`}, ${project.designRules} design rules.${answers}`);
  } else {
    for (const [path, text, name] of files) if (readFileSync(path, 'utf8') !== text) {
      writeFileSync(path, text);
      console.log(`Updated ${name}`);
    }
    console.log(`Project "${project.name}" is set up.`);
  }
}
