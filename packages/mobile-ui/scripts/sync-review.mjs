// One page for the designer to approve a sync from Figma: the theme changes as colour swatches (before → after, light
// and dark) and, for every changed component, what changed, pictures (the app on the simulator, Figma if saved), the
// measured values against Figma and a form. "Copy feedback" puts the answers on the clipboard for Claude Code.
// Used by the review-sync skill, at the end of sync-from-figma.
//   node scripts/sync-review.mjs changed <ref>                  what changed since <ref>; prints a starter review.json
//   node scripts/sync-review.mjs build <review.json> [<out.html>]  writes the page (default .sync-review/review-<date>.html)
// review.json: { "title", "since", "theme": [...from changed], "components": [{ "name", "changes", "status": "match" |
//   "differs", "measurements": [["height", "Figma", "app"]], "images": [{ "label", "path" }], "notes" }] }
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { loadProject, ROOT } from './project.mjs';

const THEME = 'packages/mobile-ui/src/theme.css';
const COMPONENTS = 'packages/mobile-ui/src/components/';
const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 });
const esc = (text) => String(text ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Every token of theme.css: name → value, colours per mode as "light/name" and "dark/name". */
export function parseTheme(css) {
  const out = {};
  let mode = '';
  for (const line of css.split('\n')) {
    const variant = line.match(/@variant (light|dark)/);
    if (variant) mode = `${variant[1]}/`;
    else if (/^\s*}/.test(line) && mode && !/^\s{6}/.test(line)) mode = '';
    const token = line.match(/^\s*--([\w-]+):\s*(.+);/);
    if (token) out[`${token[1].startsWith('color-') ? mode : ''}${token[1]}`] = token[2].trim();
  }
  return out;
}

function changed(ref) {
  const before = parseTheme(git('show', `${ref}:${THEME}`));
  const after = parseTheme(readFileSync(join(ROOT, THEME), 'utf8'));
  const theme = [...new Set([...Object.keys(before), ...Object.keys(after)])]
    .filter((name) => before[name] !== after[name])
    .map((name) => [name, before[name] ?? null, after[name] ?? null]);
  const files = git('diff', '--name-only', ref, '--', COMPONENTS).split('\n').filter(Boolean);
  const folders = [...new Set(files.map((file) => file.slice(COMPONENTS.length).split('/')[0]))];
  const components = folders.map((folder) => ({
    name: readFileSync(join(ROOT, COMPONENTS, folder, 'README.md'), 'utf8').match(/^name: (.+)$/m)?.[1] ?? folder,
    files: files.filter((file) => file.startsWith(`${COMPONENTS}${folder}/`)).map((file) => file.slice(COMPONENTS.length)),
    changes: '',
    status: 'match',
    measurements: [],
    images: [],
    notes: '',
  }));
  return { title: `Sync review — ${loadProject().name}, ${new Date().toISOString().slice(0, 10)}`, since: ref, theme, components };
}

const isColour = (value) => /^#|^rgb|^hsl|^oklch/.test(value ?? '');
const swatch = (value) => (isColour(value) ? `<span class="sw" style="background:${esc(value)}"></span>` : '');

function image(path, base) {
  const file = resolve(base, path);
  if (!existsSync(file)) return `<p class="missing">Picture not found: ${esc(path)}</p>`;
  const type = { '.png': 'png', '.jpg': 'jpeg', '.jpeg': 'jpeg' }[extname(file).toLowerCase()] ?? 'png';
  return `<img src="data:image/${type};base64,${readFileSync(file).toString('base64')}" alt="">`;
}

function build(reviewPath, outPath) {
  const review = JSON.parse(readFileSync(reviewPath, 'utf8'));
  const base = dirname(resolve(reviewPath));
  const theme = review.theme?.length
    ? `<section><h2>Theme (${review.theme.length} values)</h2><table><tr><th>Token</th><th>Before</th><th>After</th></tr>${review.theme
        .map(([name, before, after]) => `<tr><td><code>${esc(name)}</code></td><td>${swatch(before)}${esc(before ?? '—')}</td><td>${swatch(after)}${esc(after ?? '—')}</td></tr>`)
        .join('')}</table></section>`
    : '';
  const cards = review.components
    .map((c, i) => {
      const rows = (c.measurements ?? [])
        .map(([what, figma, app]) => `<tr class="${String(figma) === String(app) ? '' : 'diff'}"><td>${esc(what)}</td><td>${esc(figma)}</td><td>${esc(app)}</td></tr>`)
        .join('');
      return `<section class="card" data-name="${esc(c.name)}">
  <h2>${esc(c.name)} ${c.status ? `<span class="status ${esc(c.status)}">${c.status === 'match' ? 'Matches Figma' : 'Differs from Figma'}</span>` : ''}</h2>
  ${c.changes ? `<p>${esc(c.changes)}</p>` : ''}
  ${(c.images ?? []).length ? `<div class="images">${c.images.map((img) => `<figure>${image(img.path, base)}<figcaption>${esc(img.label)}</figcaption></figure>`).join('')}</div>` : ''}
  ${rows ? `<table><tr><th>Measured</th><th>Figma</th><th>App</th></tr>${rows}</table>` : ''}
  ${c.notes ? `<p class="notes"><b>To decide:</b> ${esc(c.notes)}</p>` : ''}
  <div class="form"><label><input type="radio" name="r${i}" value="Approved"> Approved</label>
  <label><input type="radio" name="r${i}" value="Needs changes"> Needs changes</label>
  <textarea placeholder="What should change? (optional)"></textarea></div>
</section>`;
    })
    .join('\n');
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(review.title)}</title>
<style>
body{font:15px/1.5 -apple-system,system-ui,sans-serif;margin:0;padding:24px;background:#fafafa;color:#0a0a0a;max-width:1100px}
h1{font-size:24px;margin:0 0 4px}h2{font-size:18px;margin:0 0 8px;display:flex;gap:8px;align-items:center}
section{background:#fff;border:1px solid #e5e5e5;border-radius:12px;padding:16px;margin:16px 0}
table{border-collapse:collapse;margin:8px 0}td,th{border-bottom:1px solid #e5e5e5;padding:4px 12px 4px 0;text-align:left}
tr.diff td{color:#b91c1c;font-weight:600}.sw{display:inline-block;width:14px;height:14px;border-radius:4px;border:1px solid #0002;margin-right:6px;vertical-align:-2px}
.status{font-size:12px;border-radius:99px;padding:2px 8px}.match{background:#dcfce7;color:#166534}.differs{background:#fee2e2;color:#991b1b}
.images{display:flex;gap:16px;flex-wrap:wrap}figure{margin:0}img{max-width:320px;border:1px solid #e5e5e5;border-radius:8px}figcaption{font-size:13px;color:#737373}
.form{display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-top:8px}textarea{flex:1;min-width:240px;min-height:40px;font:inherit}
.notes{background:#fef9c3;padding:8px;border-radius:8px}.missing{color:#b91c1c}button{font:inherit;padding:10px 16px;border-radius:8px;border:0;background:#0c4a6e;color:#fff;cursor:pointer}
.bar{position:sticky;bottom:0;background:#fafafa;padding:12px 0}
</style></head><body>
<h1>${esc(review.title)}</h1><p>Changes since <code>${esc(review.since)}</code>. Mark each component, then <b>Copy feedback</b> and paste it into Claude Code.</p>
${theme}
${cards}
<div class="bar"><button id="copy">Copy feedback</button> <span id="done"></span></div>
<script>
document.getElementById('copy').onclick = async () => {
  const lines = ['Sync review feedback: ' + document.title];
  for (const card of document.querySelectorAll('.card')) {
    const choice = card.querySelector('input:checked');
    const note = card.querySelector('textarea').value.trim();
    lines.push('- ' + card.dataset.name + ': ' + (choice ? choice.value : 'not reviewed') + (note ? ' — ' + note : ''));
  }
  const text = lines.join('\\n');
  try { await navigator.clipboard.writeText(text); document.getElementById('done').textContent = 'Copied.'; }
  catch { prompt('Copy this text:', text); }
};
</script></body></html>`;
  const out = outPath ?? join(ROOT, '.sync-review', `review-${new Date().toISOString().slice(0, 10)}.html`);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [command, arg, out] = process.argv.slice(2);
  if (command === 'changed' && arg) console.log(JSON.stringify(changed(arg), null, 2));
  else if (command === 'build' && arg) console.log(`Wrote ${build(arg, out)}`);
  else {
    console.error('Use: changed <ref> | build <review.json> [<out.html>]');
    process.exit(1);
  }
}
