// Checks what VoiceOver and TalkBack get from every screen of the app and of the library catalog: controls without a
// role, a name or their state, fields without a label, images without a description, controls inside controls.
// It runs apps/mobile/src/a11y.test.tsx (the screens are listed there; add each new one) and prints the problems.
//   node scripts/a11y-check.mjs            every screen
//   node scripts/a11y-check.mjs <words>    only screens whose test name contains the words, e.g. "new expense"
// Touch size, contrast, reading order and how it sounds are checked on a device (design rule A-01).
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const APP = join(dirname(fileURLToPath(import.meta.url)), '../apps/mobile');
const filter = process.argv.slice(2).join(' ');
const run = spawnSync('npx', ['jest', 'src/a11y.test.tsx', ...(filter ? ['-t', filter] : [])], { cwd: APP, encoding: 'utf8' });
const output = `${run.stdout}${run.stderr}`;
const problems = [...output.matchAll(/^\s+\+\s+"(.+)",?$/gm)].map((match) => match[1]);
const summary = output.match(/^Tests:.*$/m)?.[0] ?? 'The tests did not run.';
if (problems.length) console.log(`Problems for screen readers:\n${[...new Set(problems)].map((p) => `- ${p}`).join('\n')}`);
else if (run.status !== 0) console.log(output.split('\n').slice(-40).join('\n'));
console.log(summary);
process.exit(run.status ?? 1);
