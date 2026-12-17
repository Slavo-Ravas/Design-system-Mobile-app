// Lists what a screen is built from, read from its code: every library component with its props, its Figma
// component and the Code Connect template that maps props to Figma properties, the layout views (direction, gap and
// padding in px) and the app's own parts (ExpenseRow), each listed once with their own inventory.
// The screen-to-figma skill builds the Figma frame from it; design-rules and reviews use it too.
//   node apps/mobile/scripts/screen-inventory.mjs <screen.tsx>   e.g. "apps/mobile/src/app/(tabs)/index.tsx"
// It reads code, not the running app: a list drawn with map() shows its row once, and conditions show every branch
// (marked "if …"). Take a screenshot of each state for what is actually on screen.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const LIB = join(ROOT, 'packages/mobile-ui/src');

/** Component name → Figma node and Code Connect template, from the *.figma.ts files. */
const figma = {};
for (const file of readdirSync(LIB, { recursive: true }).filter((f) => String(f).endsWith('.figma.ts'))) {
  const text = readFileSync(join(LIB, file), 'utf8');
  const name = text.match(/^\/\/ component=(\w+)/m)?.[1];
  const node = text.match(/node-id=(\d+-\d+)/)?.[1]?.replace('-', ':');
  if (name && node) (figma[name] ??= []).push({ node, template: `packages/mobile-ui/src/${file}` });
}

const px = (step) => (step === 'px' ? 1 : Number(step) * 4);
function layout(className = '') {
  const out = [];
  const c = ` ${className} `;
  if (/ flex-row /.test(c)) out.push('row');
  else if (/ (flex-1|gap-|p[xytblr]?-)/.test(c)) out.push('column');
  for (const [, side, step] of c.matchAll(/ (gap|gap-x|gap-y|p|px|py|pt|pb|pl|pr|-?m[xytblr]?)-([\d.]+|px)(?= )/g)) out.push(`${side} ${px(step)}`);
  for (const [, what] of c.matchAll(/ (items-\w+|justify-\w+|flex-1|bg-[\w-]+|rounded-[\w-]+|border(?:-[\w-]+)?)(?= )/g)) out.push(what);
  return out.join(', ');
}

const source = (node, file) => node.getText(file).replace(/\s+/g, ' ');
const short = (text) => (text.length > 60 ? `${text.slice(0, 57)}…` : text);

function inventory(path, seen, queue) {
  const file = ts.createSourceFile(path, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const library = new Set();
  const local = new Map();
  for (const statement of file.statements) {
    if (!ts.isImportDeclaration(statement) || !statement.importClause?.namedBindings || !ts.isNamedImports(statement.importClause.namedBindings)) continue;
    const from = statement.moduleSpecifier.text;
    for (const element of statement.importClause.namedBindings.elements) {
      if (from.startsWith('@vacuumlabs/mobile-ui')) library.add(element.name.text);
      else if (from.startsWith('.')) {
        const base = resolve(dirname(path), from);
        const target = [`${base}.tsx`, `${base}/index.tsx`].find(existsSync);
        if (target) local.set(element.name.text, target);
      }
    }
  }
  // Parts defined in this file (StatusBadge next to ExpenseRow).
  const own = new Set(
    file.statements
      .map((s) => (ts.isFunctionDeclaration(s) ? s.name?.text : ts.isVariableStatement(s) ? s.declarationList.declarations[0].name.getText(file) : null))
      .filter((name) => name && /^[A-Z]/.test(name)),
  );
  const lines = [];
  const props = (attributes) =>
    attributes.properties
      .map((p) => {
        if (ts.isJsxSpreadAttribute(p)) return `{...${source(p.expression, file)}}`;
        const name = p.name.getText(file);
        if (name === 'className' || name === 'key') return null;
        if (!p.initializer) return name;
        if (ts.isJsxExpression(p.initializer) && p.initializer.expression && /^\(?</.test(p.initializer.expression.getText(file))) return `${name}=(below)`;
        const value = ts.isStringLiteral(p.initializer) ? JSON.stringify(p.initializer.text) : short(source(p.initializer.expression ?? p.initializer, file));
        return `${name}=${value}`;
      })
      .filter(Boolean)
      .join(' ');
  const visit = (node, depth, note) => {
    const pad = '  '.repeat(depth);
    if (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node)) {
      const opening = ts.isJsxElement(node) ? node.openingElement : node;
      const tag = opening.tagName.getText(file);
      const className = opening.attributes.properties.find((p) => ts.isJsxAttribute(p) && p.name.getText(file) === 'className');
      const classes = className?.initializer && ts.isStringLiteral(className.initializer) ? className.initializer.text : '';
      const all = props(opening.attributes);
      let shown = true;
      if (library.has(tag)) {
        // Text has a template per variant (text-small.figma.ts); pick the one the variant names, `p` by default.
        const variant = all.match(/\bvariant="([\w-]+)"/)?.[1];
        const templates = figma[tag] ?? [];
        const pick = templates.length > 1 ? templates.filter((f) => f.template.endsWith(`-${variant ?? 'p'}.figma.ts`)) : templates;
        const links = (pick.length ? pick : templates).map((f) => `Figma ${f.node}, ${f.template}`).join('; ');
        lines.push(`${pad}${note}${tag}${all ? ` ${all}` : ''}${classes ? `  [${layout(classes) || classes}]` : ''}${links ? `  → ${links}` : '  → no Figma component'}`);
      } else if (local.has(tag)) {
        lines.push(`${pad}${note}${tag}${all ? ` ${all}` : ''}  → app part, ${relative(ROOT, local.get(tag))}`);
        if (!seen.has(local.get(tag))) queue.push(local.get(tag));
      } else if (own.has(tag)) {
        lines.push(`${pad}${note}${tag}${all ? ` ${all}` : ''}  → app part, below`);
      } else if (tag === 'View' && classes) lines.push(`${pad}${note}View  [${layout(classes)}]`);
      else shown = false;
      const children = ts.isJsxElement(node) ? node.children : [];
      for (const child of children) visit(child, shown ? depth + 1 : depth, '');
      // Elements passed in props (media={<ItemMedia …/>}, footer={<Button …/>}).
      for (const p of opening.attributes.properties) {
        if (ts.isJsxAttribute(p) && p.initializer && ts.isJsxExpression(p.initializer) && p.initializer.expression) visit(p.initializer.expression, depth + 1, `${p.name.getText(file)}: `);
      }
      return;
    }
    if (ts.isJsxExpression(node) && node.parent && ts.isJsxElement(node.parent) && node.expression && !/[<]/.test(node.expression.getText(file)) && !ts.isCallExpression(node.expression) || (ts.isJsxExpression(node) && node.expression && ts.isCallExpression(node.expression) && !/\.map$/.test(node.expression.expression.getText(file)))) {
      lines.push(`${pad}${note}{${short(source(node.expression, file))}}`);
      return;
    }
    if (ts.isJsxText(node)) {
      const text = node.text.trim();
      if (text) lines.push(`${pad}${note}"${short(text)}"`);
      return;
    }
    if (ts.isConditionalExpression(node)) {
      visit(node.whenTrue, depth, `if ${short(source(node.condition, file))}: `);
      visit(node.whenFalse, depth, 'else: ');
      return;
    }
    if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken) {
      visit(node.right, depth, `if ${short(source(node.left, file))}: `);
      return;
    }
    if (ts.isCallExpression(node) && /\.map$/.test(node.expression.getText(file))) {
      lines.push(`${pad}${note}for each in ${short(node.expression.getText(file).replace(/\.map$/, ''))}:`);
      node.arguments.forEach((arg) => visit(arg, depth + 1, ''));
      return;
    }
    ts.forEachChild(node, (child) => visit(child, depth, note));
  };
  // Each top-level function or component, in the order of the file.
  for (const statement of file.statements) {
    const name = ts.isFunctionDeclaration(statement)
      ? statement.name?.text
      : ts.isVariableStatement(statement)
        ? statement.declarationList.declarations[0].name.getText(file)
        : null;
    if (!name) continue;
    const start = lines.length;
    visit(statement, 1, '');
    if (lines.length > start) lines.splice(start, 0, `${name}${ts.isFunctionDeclaration(statement) && statement.modifiers?.some((m) => m.kind === ts.SyntaxKind.DefaultKeyword) ? ' (the screen)' : ''}:`);
  }
  return lines;
}

const target = process.argv[2];
if (!target || !existsSync(target)) {
  console.error('Use: node apps/mobile/scripts/screen-inventory.mjs <screen.tsx>');
  process.exit(1);
}
const seen = new Set();
const queue = [resolve(target)];
while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  seen.add(path);
  console.log(`## ${relative(ROOT, path)}`);
  console.log(inventory(path, seen, queue).join('\n'));
  console.log();
}
