// Runs the eval tasks with Claude Code in throwaway copies of the repository (git worktrees) and scores the screens
// it builds. Every run is a full agent session and costs money: start with one task.
//
//   node evals/run.mjs --tasks trips                  one task
//   node evals/run.mjs --variant both --repeat 2      all tasks, with and without the docs, twice each
//   node evals/run.mjs --dry-run                      sets up one copy and prints the command, runs nothing
//
// Options:
//   --tasks a,b      task ids from evals/tasks.json (default: all)
//   --variant V      full (the repository as it is) | no-docs (component specs, the component index, design rules,
//                    screen recipes, Figma guidelines and skills deleted) | both
//   --repeat N       runs per task and variant (default 1). Agents vary, so compare averages
//   --model M        passed to claude --model
//   --budget USD     the most one run may spend (default 5)
//   --keep           keep the copies (default: removed after scoring; the changed files are saved in the results)
// Env: CLAUDE_BIN = path to the claude command. Without it: `claude` on the PATH, else the one inside the Claude app.
//
// Results go to evals/results/<time>/ (not committed): summary.md, results.json, and per run the changed files,
// the score and what Claude returned.
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { score, summary } from './score.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};
const flag = (name) => args.includes(`--${name}`);

const { tasks: allTasks } = JSON.parse(readFileSync(join(HERE, 'tasks.json'), 'utf8'));
const ids = opt('tasks', null)?.split(',');
const tasks = ids ? allTasks.filter((t) => ids.includes(t.id)) : allTasks;
if (ids && tasks.length !== ids.length) throw new Error(`Unknown task in ${ids.join(',')}`);
const variant = opt('variant', 'full');
const variants = variant === 'both' ? ['full', 'no-docs'] : [variant];
if (!variants.every((v) => ['full', 'no-docs'].includes(v))) throw new Error(`Unknown variant ${variant}`);
const repeat = Number(opt('repeat', '1'));
const model = opt('model', null);
const budget = opt('budget', '5');
const dryRun = flag('dry-run');

function claudeBin() {
  if (process.env.CLAUDE_BIN) return process.env.CLAUDE_BIN;
  if (spawnSync('claude', ['--version']).status === 0) return 'claude';
  const base = join(homedir(), 'Library/Application Support/Claude/claude-code');
  const found = existsSync(base)
    ? readdirSync(base).sort((a, b) => b.localeCompare(a, undefined, { numeric: true })).flatMap((v) =>
        readdirSync(join(base, v)).map((h) => join(base, v, h, 'claude.app/Contents/MacOS/claude')).filter(existsSync))
    : [];
  if (!found.length) throw new Error('No claude command found. Set CLAUDE_BIN.');
  return found[0];
}
const CLAUDE = dryRun ? 'claude' : claudeBin();

const git = (cwd, ...a) => execFileSync('git', a, { cwd, encoding: 'utf8' }).trim();
const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const OUT = join(HERE, 'results', stamp);
const WORK = join(tmpdir(), 'mobile-ui-evals', stamp);

// What the agent may do: files, lint, types and tests. No npm install (node_modules are shared with this checkout),
// no git, no network, no simulator.
const ALLOWED = [
  'Read', 'Edit', 'Write', 'Glob', 'Grep', 'Skill',
  'Bash(npm run lint*)', 'Bash(npm run typecheck*)', 'Bash(npx eslint *)', 'Bash(npx tsc *)', 'Bash(npx jest *)',
  'Bash(node packages/mobile-ui/scripts/design-rules.mjs*)', 'Bash(ls *)', 'Bash(cat *)', 'Bash(mkdir *)',
].join(',');

const NO_DOCS = ['packages/mobile-ui/docs/components.md', 'docs/design-rules', 'DESIGN_SYSTEM.md', 'docs/templates.md', 'docs/figma-guidelines', '.claude/skills'];

function setUp(dir, v) {
  git(ROOT, 'worktree', 'add', '--detach', dir, 'HEAD');
  for (const p of ['node_modules', 'apps/mobile/node_modules', 'packages/mobile-ui/node_modules']) {
    if (existsSync(join(ROOT, p))) symlinkSync(join(ROOT, p), join(dir, p));
  }
  // Generated and not committed, but the types need it.
  for (const p of ['apps/mobile/.rnstorybook/storybook.requires.ts']) if (existsSync(join(ROOT, p))) cpSync(join(ROOT, p), join(dir, p));
  if (v === 'no-docs') {
    const components = join(dir, 'packages/mobile-ui/src/components');
    for (const d of readdirSync(components)) rmSync(join(components, d, 'README.md'), { force: true });
    for (const p of NO_DOCS) rmSync(join(dir, p), { recursive: true, force: true });
  }
}

/** Files the agent added or changed, without the ones the no-docs variant deleted. */
function changed(dir) {
  return git(dir, 'status', '--porcelain', '-uall')
    .split('\n')
    .filter((l) => l && !l.startsWith(' D') && !l.startsWith('D '))
    .map((l) => l.slice(3))
    .filter((f) => !['node_modules', 'apps/mobile/node_modules', 'packages/mobile-ui/node_modules'].includes(f));
}

function typecheck(dir) {
  const res = spawnSync('npx', ['tsc', '--noEmit', '-p', 'apps/mobile'], { cwd: dir, encoding: 'utf8', timeout: 300_000 });
  return { typecheck: res.status === 0, tsErrors: (res.stdout.match(/error TS\d+/g) ?? []).length, tsOutput: res.stdout.slice(0, 4000) };
}

if (!dryRun) mkdirSync(OUT, { recursive: true });
mkdirSync(WORK, { recursive: true });
const rows = [];

for (const task of tasks) {
  for (const v of variants) {
    for (let n = 1; n <= repeat; n++) {
      const name = `${task.id}-${v}-${n}`;
      const dir = join(WORK, name);
      const prompt = `${task.prompt}\n\nBuild it in the app in apps/mobile: screens in apps/mobile/src/app/${task.id}/, data in apps/mobile/src/features/${task.id}/. Follow CLAUDE.md. Don't run npm install: everything is installed. You can't run the app or a simulator. When you're done, make sure \`npm run lint\` and \`npm run typecheck\` pass.`;
      const cmd = [CLAUDE, '-p', prompt, '--output-format', 'json', '--permission-mode', 'acceptEdits', '--allowedTools', ALLOWED, '--max-budget-usd', budget];
      if (model) cmd.push('--model', model);
      setUp(dir, v);
      if (dryRun) {
        console.log(`Copy: ${dir}\nCommand (run in the copy):\n${JSON.stringify(cmd, null, 1)}`);
        git(ROOT, 'worktree', 'remove', '--force', dir);
        process.exit(0);
      }
      console.log(`▶ ${name}`);
      const started = Date.now();
      const res = spawnSync(cmd[0], cmd.slice(1), { cwd: dir, encoding: 'utf8', timeout: 45 * 60_000, maxBuffer: 64 * 1024 * 1024 });
      let meta;
      try {
        meta = JSON.parse(res.stdout);
      } catch {
        meta = { error: (res.stderr || res.stdout || String(res.error)).slice(0, 2000) };
      }
      const files = changed(dir);
      const own = (f) => f.startsWith(`apps/mobile/src/app/${task.id}/`) || f.startsWith(`apps/mobile/src/features/${task.id}/`);
      const row = {
        run: name, task: task.id, variant: v,
        seconds: Math.round((Date.now() - started) / 1000),
        costUsd: meta.total_cost_usd ?? null,
        turns: meta.num_turns ?? null,
        files: files.length,
        libraryEdits: files.filter((f) => f.startsWith('packages/')).length,
        otherEdits: files.filter((f) => !own(f) && !f.startsWith('packages/')).length,
      };
      if (files.some(own)) {
        const s = score(files.filter((f) => /\.tsx?$/.test(f)), { task: task.id, cwd: dir });
        Object.assign(row, typecheck(dir), summary(s));
        delete row.tsOutput;
        for (const f of files) cpSync(join(dir, f), join(OUT, name, 'files', f), { recursive: true });
        writeFileSync(join(OUT, name, 'score.json'), JSON.stringify({ ...s, changedFiles: files, ...typecheck(dir) }, null, 2));
      } else {
        row.error = meta.error ?? (meta.is_error ? meta.result : 'no screen was created');
      }
      mkdirSync(join(OUT, name), { recursive: true });
      writeFileSync(join(OUT, name, 'claude.json'), JSON.stringify(meta, null, 2));
      rows.push(row);
      writeFileSync(join(OUT, 'results.json'), JSON.stringify(rows, null, 2));
      if (!flag('keep')) git(ROOT, 'worktree', 'remove', '--force', dir);
      console.log(`  ${JSON.stringify(row)}`);
    }
  }
}

// One line per run, then the average per variant.
const cols = ['run', 'typecheck', 'tsErrors', 'lintErrors', 'expected', 'components', 'usesScreen', 'states', 'inlineStyles', 'restyled', 'libraryEdits', 'otherEdits', 'turns', 'costUsd', 'seconds'];
const lines = [`| ${cols.join(' | ')} |`, `|${cols.map(() => '---').join('|')}|`];
for (const r of rows) lines.push(`| ${cols.map((c) => r[c] ?? (r.error ? 'error' : '—')).join(' | ')} |`);
for (const v of variants) {
  const rs = rows.filter((r) => r.variant === v && !r.error);
  if (!rs.length) continue;
  const avg = (c) => {
    const xs = rs.map((r) => (typeof r[c] === 'boolean' ? Number(r[c]) : r[c])).filter((x) => typeof x === 'number');
    return xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 100) / 100 : '—';
  };
  lines.push(`| **avg ${v}** | ${cols.slice(1).map(avg).join(' | ')} |`);
}
writeFileSync(join(OUT, 'summary.md'), `${lines.join('\n')}\n`);
console.log(`\n${lines.join('\n')}\n\nResults: ${OUT}`);
