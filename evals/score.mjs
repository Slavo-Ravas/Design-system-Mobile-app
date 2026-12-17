// Scores screens built with @vacuumlabs/mobile-ui by checks of their source. Reads only.
//
//   node evals/score.mjs <files or folders…> [--task <id>]
//   e.g. node evals/score.mjs apps/mobile/src/app/expense apps/mobile/src/features/expenses --task new-trip
//
// Measures (lower is better unless noted):
//   lintErrors     errors of `npm run lint` in these files: React Native elements the library replaces, colours,
//                  made-up sizes, hover, dark: colours, font weights (byRule says which)
//   components     library components imported (higher = more reuse)
//   expected       share of the task's expected components that were used (needs --task; higher is better)
//   usesScreen     the screens start from Screen or LoadError of apps/mobile/src/lib/screen.tsx (higher is better)
//   inlineStyles   style={{…}} objects: sizes and colours outside the tokens (safe area distances don't count)
//   restyled       className on a library control that changes its colour, height, radius or padding
//   states         which of loading (Skeleton), empty (Empty) and error (Alert, LoadError) the screens show
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');

function sources(paths) {
  const out = [];
  for (const p of paths) {
    if (!existsSync(p)) continue;
    if (statSync(p).isDirectory()) out.push(...sources(readdirSync(p).map((f) => join(p, f))));
    else if (/\.tsx?$/.test(p) && !/\.test\.tsx?$/.test(p)) out.push(p);
  }
  return out;
}

const CONTROLS = 'Button|Input|Textarea|Select|Badge|Switch|Checkbox|Chip|Card|Item|Alert|TopBar';
const RESTYLE = new RegExp(`<(?:${CONTROLS})\\b[^>]*className=["{][^>]*\\b(?:bg-|text-(?:primary|secondary|destructive|muted|foreground|white|black)\\b|h-\\d|min-h-\\d|rounded-|p[xytrbl]?-\\d|border-)`, 'g');

function lint(files, cwd) {
  if (!files.length) return { errors: 0, byRule: {}, messages: [] };
  const res = spawnSync('npx', ['eslint', '--format', 'json', ...files], { cwd, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  let report = [];
  try {
    report = JSON.parse(res.stdout);
  } catch {
    return { errors: -1, byRule: {}, messages: [(res.stderr || res.stdout).slice(0, 2000)] };
  }
  const byRule = {};
  const messages = [];
  for (const file of report) {
    for (const m of file.messages) {
      if (m.severity !== 2) continue;
      byRule[m.ruleId ?? 'parse'] = (byRule[m.ruleId ?? 'parse'] ?? 0) + 1;
      messages.push(`${relative(cwd, file.filePath)}:${m.line} ${m.ruleId}: ${m.message}`);
    }
  }
  return { errors: messages.length, byRule, messages };
}

export function score(paths, { task: taskId, cwd = ROOT } = {}) {
  const files = sources(paths.map((p) => resolve(cwd, p)));
  const used = new Set();
  const result = { files: files.map((f) => relative(cwd, f)), components: [], usesScreen: false, inlineStyles: [], restyled: [] };
  for (const f of files) {
    const text = readFileSync(f, 'utf8');
    const rel = relative(cwd, f);
    for (const m of text.matchAll(/import\s*\{([^}]*)\}\s*from\s*['"]@vacuumlabs\/mobile-ui['"]/g)) {
      for (const name of m[1].split(',').map((s) => s.trim().replace(/^type\s+/, '').split(/\s+as\s+/)[0])) if (name) used.add(name);
    }
    if (/import\s*\{[^}]*\b(Screen|LoadError)\b[^}]*\}\s*from\s*['"][^'"]*lib\/screen['"]/.test(text)) result.usesScreen = true;
    text.split('\n').forEach((line, i) => {
      if (/^\s*(\/\/|\*|\/\*)/.test(line)) return;
      // Distances from the safe area (insets) can only be set this way, as lib/screen.tsx does.
      for (const m of line.matchAll(/style=\{\{[^}]*\}?/g)) if (!/:\s*[^,}]*\b(insets?|top|bottom|left|right)\b/.test(m[0])) result.inlineStyles.push(`${rel}:${i + 1} ${m[0]}`);
      for (const m of line.matchAll(RESTYLE)) result.restyled.push(`${rel}:${i + 1} ${m[0].slice(0, 120)}`);
    });
  }
  result.components = [...used].filter((n) => /^[A-Z]|^toast$/.test(n) && !/Props$/.test(n)).sort();
  result.states = {
    loading: used.has('Skeleton') || used.has('Spinner'),
    empty: used.has('Empty'),
    error: used.has('Alert') || files.some((f) => /\bLoadError\b/.test(readFileSync(f, 'utf8'))),
  };
  result.lint = lint(files, cwd);
  if (taskId) {
    const { tasks } = JSON.parse(readFileSync(join(HERE, 'tasks.json'), 'utf8'));
    const task = tasks.find((t) => t.id === taskId);
    if (!task) throw new Error(`unknown task ${taskId}`);
    const missing = task.expect.filter((e) => !(Array.isArray(e) ? e : [e]).some((n) => used.has(n)));
    result.expected = Math.round(((task.expect.length - missing.length) / task.expect.length) * 100);
    result.missingExpected = missing.map((e) => (Array.isArray(e) ? e.join(' or ') : e));
  }
  return result;
}

export function summary(r) {
  return {
    lintErrors: r.lint.errors,
    expected: r.expected ?? null,
    components: r.components.length,
    usesScreen: r.usesScreen,
    states: Object.entries(r.states).filter(([, v]) => v).map(([k]) => k).join('+') || '—',
    inlineStyles: r.inlineStyles.length,
    restyled: r.restyled.length,
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const i = args.indexOf('--task');
  const task = i >= 0 ? args.splice(i, 2)[1] : undefined;
  if (!args.length) {
    console.error('Use: node evals/score.mjs <files or folders…> [--task <id>]');
    process.exit(2);
  }
  const r = score(args, { task, cwd: process.cwd() });
  console.log(JSON.stringify({ summary: summary(r), ...r }, null, 2));
}
