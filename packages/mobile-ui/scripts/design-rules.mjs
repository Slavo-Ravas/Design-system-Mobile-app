// Reads and checks the design rules. docs/design-rules/default.md holds the base template's rules; a project may
// have its own in docs/design-rules/project.md (written with the design-rules skill). `designRules.source` in
// project.config.json picks the set that applies.
//   node scripts/design-rules.mjs              prints every rule that applies: ID, set by, title
//   node scripts/design-rules.mjs --active     prints which file applies
//   node scripts/design-rules.mjs --checklist  prints every rule ID a set must decide (the default rules)
//   node scripts/design-rules.mjs --missing    prints the default rules project.md does not have yet
//   node scripts/design-rules.mjs --check      checks the rules that apply (also part of npm run check)
// `npm run check` fails when a rule is malformed or project.md lacks a default rule (it may change it, not skip it).
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { loadProject } from './project.mjs';
import { PKG } from './specs.mjs';

export const DEFAULT_RULES = 'docs/design-rules/default.md';
export const PROJECT_RULES = 'docs/design-rules/project.md';
const HEADING = /^### ([A-Z]-\d{2}) (.+)$/;
const FIELD = /^- \*\*(Rule|Set by|Source|Code):\*\* ?(.*)$/;
const SET_BY = new Set(['template', 'designer']);
const read = (file) => readFileSync(`${PKG}../../${file}`, 'utf8');

/** The rules file that applies to this project. */
export const activeRules = () => (loadProject().designRules === 'project' ? PROJECT_RULES : DEFAULT_RULES);

export function parseRules(file = DEFAULT_RULES, text = read(file)) {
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
  return { rules, problems: problems.map((problem) => `${file}: ${problem}`) };
}

/** Default rules that project.md does not have yet (after an update from the base, for example). */
export function missingRules() {
  const own = new Set(parseRules(PROJECT_RULES).rules.map((rule) => rule.id));
  return parseRules().rules.filter((rule) => !own.has(rule.id));
}

/** The rules that apply and every problem with them. */
export function checkRules() {
  const base = parseRules();
  const file = activeRules();
  if (file === DEFAULT_RULES) return base;
  if (!existsSync(`${PKG}../../${file}`)) return { rules: [], problems: [`${file} is missing, but project.config.json says designRules.source is "project"`] };
  const project = parseRules(file);
  const missing = missingRules().map((rule) => `${file} does not decide ${rule.id} ${rule.title} yet (a default rule). Run the design-rules skill.`);
  return { rules: project.rules, problems: [...base.problems, ...project.problems, ...missing] };
}

/** Rule IDs named in brackets, such as [L-05] or [S-01, B-03], that the rules that apply do not have. */
export function unknownRuleIds(text) {
  const known = new Set(parseRules(activeRules()).rules.map((rule) => rule.id));
  const named = [...text.matchAll(/\[([A-Z]-\d{2}(?:, [A-Z]-\d{2})*)\]/g)].flatMap((match) => match[1].split(', '));
  return [...new Set(named.filter((id) => !known.has(id)))];
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const line = (rule) => `${rule.id}\t${rule['Set by']}\t${rule.title}`;
  if (process.argv.includes('--missing')) {
    for (const rule of missingRules()) console.log(line(rule));
  } else if (process.argv.includes('--active')) {
    console.log(activeRules());
  } else if (process.argv.includes('--checklist')) {
    for (const rule of parseRules(DEFAULT_RULES).rules) console.log(line(rule));
  } else if (process.argv.includes('--check')) {
    const { rules, problems } = checkRules();
    if (problems.length) {
      console.error(problems.join('\n'));
      process.exit(1);
    }
    console.log(`OK: ${rules.length} design rules in ${activeRules()}`);
  } else {
    const { rules, problems } = checkRules();
    if (problems.length) {
      console.error(problems.join('\n'));
      process.exit(1);
    }
    for (const rule of rules) console.log(line(rule));
  }
}
