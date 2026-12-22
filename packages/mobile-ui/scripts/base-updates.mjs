// Brings updates from the base template repository into a project copy (the pull-base-updates skill).
// The project's repository has the base repository as the git remote `upstream`.
//   node scripts/base-updates.mjs preview [ref]  what the base changed since the last merge (default upstream/main):
//                                                commits, new and changed components, files both sides changed, and
//                                                the Figma to-do for the project's designer
//   node scripts/base-updates.mjs resolve        during `git merge`: settles the conflicts that have a rule and lists
//                                                the rest
// Figma files cannot be merged: what the base changed in its Figma library is repeated in the project's file.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { BASE_FIGMA_FILE, ROOT } from './project.mjs';

const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).trimEnd();
const gitOr = (fallback, ...args) => {
  try {
    return git(...args);
  } catch {
    return fallback;
  }
};
const lines = (text) => (text ? text.split('\n') : []);

const PKG = 'packages/mobile-ui';
const SNAPSHOT = `${PKG}/docs/figma-components.json`;
/** The project's own files: when both sides changed them, the project's version stays. */
export const OURS = [
  'project.config.json',
  'apps/mobile/src/features/prototypes.ts',
  `${PKG}/tokens/figma-variables.json`,
  `${PKG}/src/theme.css`,
  `${PKG}/docs/figma-check-baseline.json`,
  `${PKG}/docs/figma-fingerprints.json`,
  'apps/mobile/scripts/figma-compare/figma.json',
];
/** Generated from other files: take the base's, then regenerate (project.mjs puts the project's values back into
 * app.json and figma.config.json). */
export const GENERATED = [
  'apps/mobile/app.json',
  `${PKG}/figma.config.json`,
  `${PKG}/docs/components.md`,
  `${PKG}/docs/figma-descriptions.json`,
  `${PKG}/docs/figma-nodes.json`,
  `${PKG}/docs/tokens.md`,
  `${PKG}/tokens/tokens.json`,
  'docs/figma-guidelines/components.md',
  'package-lock.json',
];
/** Logs both sides add to: keep every entry. */
export const UNION = ['docs/figma-changes.md'];

export function rule(file) {
  if (OURS.includes(file) || file.startsWith('apps/mobile/assets/')) return 'ours';
  if (file === SNAPSHOT) return "ours + base's new components";
  if (GENERATED.includes(file)) return 'generated';
  if (UNION.includes(file)) return 'both';
  return 'by hand';
}

const snapshot = (ref) => JSON.parse(gitOr('{"components":{}}', 'show', `${ref}:${SNAPSHOT}`)).components;
const link = (id) => `${BASE_FIGMA_FILE}?node-id=${id.replace(':', '-')}`;

function preview(ref) {
  const base = gitOr('', 'merge-base', 'HEAD', ref);
  if (!base) throw new Error(`No common history with ${ref}. Is the remote "upstream" set up and fetched (git fetch upstream)?`);
  const commits = lines(git('log', '--oneline', '--no-merges', `${base}..${ref}`));
  if (!commits.length) return 'The project already has every update of the base.';
  const out = [`BASE COMMITS (${commits.length}) since the last merge:`, ...commits.map((commit) => `  ${commit}`)];

  const before = snapshot(base);
  const after = snapshot(ref);
  const added = Object.entries(after).filter(([id]) => !(id in before));
  const gone = Object.entries(before).filter(([id]) => !(id in after));
  const redrawn = added.filter(([, c]) => gone.some(([, old]) => old.name === c.name));
  const fresh = added.filter((entry) => !redrawn.includes(entry));
  if (fresh.length) out.push('', "NEW BASE COMPONENTS (the project's Figma file does not have them):", ...fresh.map(([id, c]) => `  ${c.name} ${id} ${link(id)}`));
  if (redrawn.length) out.push('', 'BASE COMPONENTS REDRAWN (new node in the base file):', ...redrawn.map(([id, c]) => `  ${c.name} → ${id} ${link(id)}`));

  const baseChanged = lines(git('diff', '--name-only', base, ref));
  const specs = baseChanged.filter((file) => /^packages\/mobile-ui\/src\/(components\/[^/]+|icon-sets)\/README\.md$/.test(file));
  if (specs.length) out.push('', 'CHANGED SPECS (behaviour or docs of these components changed in the base):', ...specs.map((file) => `  ${file}`));
  if (baseChanged.includes('docs/design-rules/default.md')) out.push('', 'DESIGN RULES changed in the base (docs/design-rules/default.md).');

  const ours = new Set(lines(git('diff', '--name-only', base, 'HEAD')));
  const both = baseChanged.filter((file) => ours.has(file));
  if (both.length) out.push('', 'CHANGED ON BOTH SIDES (may conflict; the rule in brackets):', ...both.map((file) => `  [${rule(file)}] ${file}`));

  const headings = lines(git('diff', '--unified=0', base, ref, '--', 'docs/figma-changes.md'))
    .filter((line) => /^\+#{2,3} /.test(line))
    .map((line) => line.slice(1));
  if (fresh.length || redrawn.length || headings.length) {
    out.push('', "FIGMA TO-DO for the project's designer (Figma files cannot be merged):");
    for (const [id, c] of fresh) out.push(`  - Copy ${c.name} from the base library (${link(id)}) into the project's file and restyle it.`);
    for (const [id, c] of redrawn) out.push(`  - ${c.name} was redrawn in the base (${link(id)}): copy the new one in, replacing the old one.`);
    if (headings.length) out.push('  - Repeat what suits the project from these base Figma changes (docs/figma-changes.md):', ...headings.map((heading) => `      ${heading}`));
  }
  return out.join('\n');
}

function resolve() {
  const conflicted = lines(git('diff', '--name-only', '--diff-filter=U'));
  if (!conflicted.length) return 'No conflicts left.';
  const out = [];
  const byHand = [];
  for (const file of conflicted) {
    const how = rule(file);
    if (how === 'ours' || how === 'generated') {
      git('checkout', how === 'ours' ? '--ours' : '--theirs', '--', file);
      git('add', '--', file);
      out.push(`${how === 'ours' ? "kept the project's" : "took the base's (regenerate it)"} ${file}`);
    } else if (file === SNAPSHOT) {
      const ours = JSON.parse(gitOr('{}', 'show', `:2:${file}`));
      const theirs = JSON.parse(gitOr('{}', 'show', `:3:${file}`)).components ?? {};
      const added = Object.keys(theirs).filter((id) => !(id in ours.components));
      for (const id of added) ours.components[id] = theirs[id];
      writeFileSync(join(ROOT, file), `${JSON.stringify(ours, null, 2)}\n`);
      git('add', '--', file);
      out.push(`kept the project's ${file}${added.length ? `, added the base's ${added.map((id) => theirs[id].name).join(', ')}` : ''}`);
    } else if (how === 'both') {
      const dir = mkdtempSync(join(tmpdir(), 'union-'));
      const stage = (n) => {
        const path = join(dir, String(n));
        writeFileSync(path, gitOr('', 'show', `:${n}:${file}`));
        return path;
      };
      const [mine, common, theirs] = [stage(2), stage(1), stage(3)];
      execFileSync('git', ['merge-file', '--union', mine, common, theirs], { cwd: ROOT });
      writeFileSync(join(ROOT, file), readFileSync(mine, 'utf8'));
      git('add', '--', file);
      out.push(`kept both sides' entries in ${file} (check the order of the new sections)`);
    } else byHand.push(file);
  }
  if (byHand.length) out.push('', 'MERGE BY HAND (component code, specs, scripts, docs):', ...byHand.map((file) => `  ${file}`));
  return out.join('\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [command, ref = 'upstream/main'] = process.argv.slice(2);
  if (command === 'preview') console.log(preview(ref));
  else if (command === 'resolve') console.log(resolve());
  else {
    console.error('Use: preview [ref] | resolve');
    process.exit(1);
  }
}
