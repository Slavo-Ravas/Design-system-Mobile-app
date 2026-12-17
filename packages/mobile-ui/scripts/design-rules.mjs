// Reads and checks the design rules in docs/design-rules/default.md at the repository root.
//   node scripts/design-rules.mjs            prints every rule: ID, set by, title
// `npm run check` fails when a rule is malformed (see the format at the top of the file).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { PKG } from './specs.mjs';

export const RULES = `${PKG}../../docs/design-rules/default.md`;
const HEADING = /^### ([A-Z]-\d{2}) (.+)$/;
const FIELD = /^- \*\*(Rule|Set by|Source|Code):\*\* ?(.*)$/;
const SET_BY = new Set(['template', 'designer']);

export function parseRules(text = readFileSync(RULES, 'utf8')) {
  const rules = [];
  const problems = [];
  let current = null;
  const finish = () => {
    if (!current) return;
    if (!current.Rule) problems.push(`${current.id} has no "- **Rule:**" line`);
    if (!SET_BY.has(current['Set by'])) problems.push(`${current.id}: "Set by" must be template or designer`);
    if (!current.Source) problems.push(`${current.id} has no "- **Source:**" line`);
    if (rules.some((rule) => rule.id === current.id)) problems.push(`${current.id} appears twice`);
    rules.push(current);
  };
  for (const line of text.split('\n')) {
    if (line.startsWith('### ')) {
      finish();
      const match = line.match(HEADING);
      current = match ? { id: match[1], title: match[2] } : null;
      if (!match) problems.push(`heading "${line}" must look like "### L-01 Title"`);
    } else if (current) {
      const field = line.match(FIELD);
      if (field) current[field[1]] = field[2].trim();
    }
  }
  finish();
  if (!rules.length) problems.push('no rules');
  return { rules, problems: problems.map((problem) => `docs/design-rules/default.md: ${problem}`) };
}

/** Rule IDs named in brackets, such as [L-05] or [S-01, B-03], that do not exist. */
export function unknownRuleIds(text) {
  const known = new Set(parseRules().rules.map((rule) => rule.id));
  const named = [...text.matchAll(/\[([A-Z]-\d{2}(?:, [A-Z]-\d{2})*)\]/g)].flatMap((match) => match[1].split(', '));
  return [...new Set(named.filter((id) => !known.has(id)))];
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { rules, problems } = parseRules();
  if (problems.length) {
    console.error(problems.join('\n'));
    process.exit(1);
  }
  for (const rule of rules) console.log(`${rule.id}\t${rule['Set by']}\t${rule.title}`);
}
