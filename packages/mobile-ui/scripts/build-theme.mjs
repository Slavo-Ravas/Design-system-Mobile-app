// Turns the Figma snapshot into src/theme.css, tokens/tokens.json and docs/tokens.md.
//   npm run build:theme   writes the files, after the snapshot or tokens/token-purposes.json changed
//   npm run check:tokens  fails when a file is out of date, a token has no purpose, or Figma has a variable nobody decided about
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const figma = JSON.parse(readFileSync(new URL('../tokens/figma-variables.json', import.meta.url), 'utf8'));

// Same name in Figma (base/<name>) and in code.
const SAME_NAME = [
  'background', 'foreground', 'card', 'card-foreground', 'popover', 'popover-foreground',
  'primary', 'primary-foreground', 'secondary', 'secondary-foreground', 'muted', 'muted-foreground',
  'accent', 'accent-foreground', 'destructive', 'border', 'input', 'ring',
  'success', 'success-foreground', 'warning', 'warning-foreground', 'info', 'info-foreground',
  'chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5',
];
// Code name -> Figma variable whose name cannot be used in code.
const RENAMED = {
  field: 'custom/background dark:input\\30',
  'destructive-fill': 'custom/destructive dark:destructive\\60',
  selected: 'custom/bg-primary\\5 dark:bg-primary\\10',
  'switch-track': 'custom/input dark:input\\80',
  'focus-ring': 'custom/outline',
  'focus-ring-destructive': 'custom/destructive\\20 dark:destructive\\40',
  'destructive-surface': 'base/destructive-foreground',
};
// Approved differences from Figma. See tokens/MAPPING.md and FIGMA-FIXES.md.
const IN_CODE_ONLY = {
  'destructive-foreground': { light: '#ffffff', dark: '#ffffff' },
  // Text Code has the same dark block in both themes.
  code: { light: '#18181b', dark: '#18181b' },
  'code-foreground': { light: '#ffffff', dark: '#ffffff' },
  // Text on the blue Verified badge is pure white, unlike the other badges.
  'verified-foreground': { light: '#ffffff', dark: '#ffffff' },
  // Black at 60 %, as behind the Bottom Sheet in Figma, where it is not a variable.
  overlay: { light: '#00000099', dark: '#00000099' },
};

// Figma colors the code leaves out on purpose. A new variable in Figma must end up here or above.
const LEFT_OUT = [
  [/^base\/sidebar/, 'Sidebar of the web version'],
  [/^alpha\//, 'Imitates transparency. Use an opacity modifier such as bg-primary/50'],
  [/^base\/ring-offset$/, 'Same as background'],
  [/^base\/scroll-border$/, 'Same as border'],
  [/^custom\/border dark:input-dark$/, 'Same as input'],
  [/^custom\/blue-500 dark:blue-600$/, 'Same as info'],
  [/^custom\/green-600 dark:green-600$/, 'Same as success'],
  [/^custom\/orange-500 dark:orange-600$/, 'Points to yellow in Figma. Use warning'],
  [/^custom\/(background|accent) dark:(calendar|input)\\(30|50)$/, 'Not used by any component in code'],
  [/^custom\/destructive dark:destructive\\(70|90)$/, 'Not used by any component in code'],
  [/^custom\/destructive\\40 dark:destructive\\60$/, 'Not used by any component in code'],
  [/^custom\/outline\\10 dark:outline\\20$/, 'Not used by any component in code'],
  [/^custom\/(dark:input|ring dark:input-dark( 2)?)$/, 'Not used by any component in code'],
  [/^custom\/bg-background\\20 dark:bg-background\\10$/, 'Not used by any component in code'],
];

const read = (name) => {
  const value = figma.color[name];
  if (!value) throw new Error(`Missing in the Figma snapshot: ${name}`);
  return value;
};
const colors = {
  ...Object.fromEntries(SAME_NAME.map((name) => [name, read(`base/${name}`)])),
  ...Object.fromEntries(Object.entries(RENAMED).map(([name, source]) => [name, read(source)])),
  ...IN_CODE_ONLY,
};

const block = (mode) =>
  Object.entries(colors).map(([name, value]) => `      --color-${name}: ${value[mode]};`).join('\n');
const pick = (pattern, format) =>
  Object.entries(figma.theme).flatMap(([name, value]) => {
    const match = name.match(pattern);
    return match ? [`  ${format(match[1], value)}`] : [];
  }).join('\n');

const CONTROL = 48;
const TOAST_SHADOW = { x: 0, y: 4, blur: 12, spread: -1, color: '#0000001a' };

const css = `/* Generated from tokens/figma-variables.json by scripts/build-theme.mjs. Do not edit by hand. */

@theme {
  /* One font file per weight, because Android does not switch weights by itself. */
  --font-sans: 'Geist_400Regular';
  --font-sans-medium: 'Geist_500Medium';
  --font-sans-semibold: 'Geist_600SemiBold';
  --font-sans-bold: 'Geist_700Bold';
  --font-mono: 'GeistMono_400Regular';

${pick(/^text\/(\w+)\/font-size$/, (n, v) => `--text-${n}: ${v}px;`)}
  /* A hundredth less than in Figma: with a whole number iOS adds a third of a point to every text. */
${pick(/^text\/(\w+)\/line-height$/, (n, v) => `--text-${n}--line-height: ${v - 0.01}px;`)}

${pick(/^radius\/(\w+)$/, (n, v) => `--radius-${n}: ${v}px;`)}

  /* Smallest height of inputs, selects and medium buttons. Figma still says 36. */
  --spacing-control: ${CONTROL}px;

  /* Sonner in Figma has a shadow of its own, outside the shadow styles. */
  --shadow-toast: 0 ${TOAST_SHADOW.y}px ${TOAST_SHADOW.blur}px ${TOAST_SHADOW.spread}px ${TOAST_SHADOW.color};
}

@layer theme {
  :root {
    @variant light {
${block('light')}
    }

    @variant dark {
${block('dark')}
    }
  }
}
`;

// ---------- tokens.json: the same tokens as W3C Design Tokens, with the purpose of each ----------
const problems = [];
const purposes = JSON.parse(readFileSync(new URL('../tokens/token-purposes.json', import.meta.url), 'utf8'));
const used = new Set();
const purpose = (group, name) => {
  used.add(`${group}/${name}`);
  const text = purposes[group]?.[name];
  if (!text) problems.push(`${group} "${name}" has no purpose. Add one sentence to tokens/token-purposes.json.`);
  return text ?? '';
};
const channel = (hex, at) => +(parseInt(hex.slice(at, at + 2), 16) / 255).toFixed(4);
const color = (hex) => ({
  colorSpace: 'srgb', components: [channel(hex, 1), channel(hex, 3), channel(hex, 5)], alpha: hex.length === 9 ? channel(hex, 7) : 1, hex: hex.slice(0, 7),
});
const px = (value) => ({ value, unit: 'px' });
const extra = (data) => ({ $extensions: { 'com.vacuumlabs.mobile-ui': data } });
const token = (group, name, $value, data) => [name, { $value, $description: purpose(group, name), ...extra(data) }];
const steps = (pattern) => Object.entries(figma.theme).flatMap(([name, value]) => {
  const match = name.match(pattern);
  return match ? [[match[1], value]] : [];
});

const figmaNameOf = (name) => (name in IN_CODE_ONLY ? null : (RENAMED[name] ?? `base/${name}`));
const classOf = (name) => {
  if (name.endsWith('foreground') || name === 'destructive') return `text-${name}`;
  if (name === 'border' || name === 'input') return `border-${name}`;
  return /(^|-)ring(-|$)/.test(name) ? `ring-${name}` : `bg-${name}`;
};
const shadows = {};
for (const [name, value] of Object.entries(figma.theme)) {
  const match = name.match(/^shadow\/(\w+)\/(?:(\d)\/)?(offset-x|offset-y|blur-radius|spread-radius|color)$/);
  if (match) ((shadows[match[1]] ??= {})[match[2] ?? 1] ??= {})[{ 'offset-x': 'x', 'offset-y': 'y', 'blur-radius': 'blur', 'spread-radius': 'spread', color: 'color' }[match[3]]] = value;
}
const layer = (s) => ({ color: color(s.color), offsetX: px(s.x), offsetY: px(s.y), blur: px(s.blur), spread: px(s.spread) });
const FONTS = { sans: 'Geist_400Regular', 'sans-medium': 'Geist_500Medium', 'sans-semibold': 'Geist_600SemiBold', 'sans-bold': 'Geist_700Bold', mono: 'GeistMono_400Regular' };

const tokens = {
  $description: 'Tokens of @vacuumlabs/mobile-ui in the W3C Design Tokens format. Generated by `npm run build:theme`, do not edit by hand. $value of a color is light mode, dark is in $extensions. "figma": null means the token exists only in code.',
  color: {
    $type: 'color',
    ...Object.fromEntries(Object.entries(colors).map(([name, { light, dark }]) =>
      token('color', name, color(light), { figma: figmaNameOf(name), class: classOf(name), modes: { light: color(light), dark: color(dark) } }))),
  },
  font: { $type: 'fontFamily', ...Object.fromEntries(Object.entries(FONTS).map(([name, file]) => token('font', name, [file], { figma: name === 'mono' ? 'font/font-mono' : 'font/font-sans', class: `font-${name}` }))) },
  text: Object.fromEntries(steps(/^text\/(\w+)\/font-size$/).map(([name, size]) => [name, {
    $description: purpose('text', name),
    ...extra({ figma: `text/${name}`, class: `text-${name}` }),
    'font-size': { $type: 'dimension', $value: px(size) },
    'line-height': { $type: 'dimension', $value: px(figma.theme[`text/${name}/line-height`]) },
  }])),
  radius: { $type: 'dimension', ...Object.fromEntries(steps(/^radius\/(\w+)$/).map(([name, value]) => token('radius', name, px(value), { figma: `radius/${name}`, class: `rounded-${name}` }))) },
  shadow: {
    $type: 'shadow',
    ...Object.fromEntries(Object.entries(shadows).map(([name, layers]) => token('shadow', name, Object.values(layers).map(layer), { figma: `shadow/${name}`, class: `shadow-${name}` }))),
    ...Object.fromEntries([token('shadow', 'toast', [layer(TOAST_SHADOW)], { figma: null, class: 'shadow-toast' })]),
  },
  size: { $type: 'dimension', ...Object.fromEntries([token('size', 'control', px(CONTROL), { figma: null, class: 'min-h-control' })]) },
};

// ---------- What nobody would notice otherwise ----------
for (const [group, entries] of Object.entries(purposes)) {
  if (group !== '$comment') for (const name of Object.keys(entries)) if (!used.has(`${group}/${name}`)) problems.push(`tokens/token-purposes.json describes ${group} "${name}", which does not exist.`);
}
const inCode = new Set(Object.keys(colors).map(figmaNameOf));
for (const name of Object.keys(figma.color)) {
  if (!inCode.has(name) && !LEFT_OUT.some(([pattern]) => pattern.test(name))) {
    problems.push(`Figma variable "${name}" is neither used nor left out. Add it to SAME_NAME, RENAMED or LEFT_OUT in scripts/build-theme.mjs.`);
  }
}
for (const name of Object.keys(figma.color)) {
  const twin = LEFT_OUT.find(([pattern]) => pattern.test(name))?.[1].match(/^Same as ([\w-]+)$/)?.[1];
  if (twin && ['light', 'dark'].some((mode) => figma.color[name][mode] !== colors[twin][mode])) problems.push(`Figma variable "${name}" is left out as the same as ${twin}, but the values differ now.`);
}
if (figma.theme['font/font-sans'] !== 'Geist' || figma.theme['font/font-mono'] !== 'Geist Mono') problems.push('The font changed in Figma. The app has to load the new font files, see src/lib/fonts.ts.');
// Shadows and spacing come from Tailwind, so they have to be the same there as in Figma.
const tailwind = readFileSync(new URL(import.meta.resolve('tailwindcss/theme.css')), 'utf8');
for (const [name, layers] of Object.entries(shadows)) {
  const value = tailwind.match(new RegExp(`--shadow-${name}: ([^;]+);`))?.[1] ?? '';
  const theirs = value.split(/,\s*/).map((part) => {
    const [size, alpha] = part.split(' rgb(0 0 0 / ');
    const [x, y, blur = 0, spread = 0] = size.split(' ').map(parseFloat);
    return [x, y, blur, spread, Math.round(parseFloat(alpha) * 100)].join(' ');
  });
  const ours = Object.values(layers).map((s) => [s.x, s.y, s.blur, s.spread, Math.round((parseInt(s.color.slice(7), 16) / 255) * 100)].join(' '));
  if (theirs.join() !== ours.join()) problems.push(`shadow/${name} differs: Figma "${ours}", Tailwind "${theirs}". Write it into theme.css.`);
}
for (const [name, value] of Object.entries(figma.primitive)) {
  const step = name.match(/^spacing\/([\d-]+)$/)?.[1];
  if (step && parseFloat(step.replace('-', '.')) * 4 !== value) problems.push(`${name} is ${value} in Figma, but the class with that number gives ${parseFloat(step.replace('-', '.')) * 4}.`);
}

// ---------- docs/tokens.md ----------
const same = (value) => (value.length === 9 ? `${value.slice(0, 7)} at ${Math.round((parseInt(value.slice(7), 16) / 255) * 100)} %` : value);
const rows = (group, cells) => Object.entries(tokens[group]).filter(([name]) => !name.startsWith('$')).map(([name, t]) => {
  const data = t.$extensions['com.vacuumlabs.mobile-ui'];
  return `| \`${group}.${name}\` | ${t.$description} | \`${data.class}\` | ${cells(name, t)} | ${data.figma ? `\`${data.figma}\`` : 'only in code'} | [tokens.json](../tokens/tokens.json) |`;
}).join('\n');
const docs = `# Tokens

<!-- Generated by \`npm run build:theme\`. Do not edit by hand. Purposes are in tokens/token-purposes.json. -->

Every value a screen may use. Pick by purpose, never by how the color looks. Each row is one token: its name (the path
in [tokens.json](../tokens/tokens.json), the W3C Design Tokens (DTCG) source), its purpose, the class to write in code,
its value and its Figma variable. Which tokens a component uses is in "Tokens used" of its spec.

- The same class works in light and dark. Never add \`dark:\`.
- A color name works with \`bg-\`, \`text-\`, \`border-\` and \`ring-\`. The table shows the usual one.
- A fill and its text belong together: \`bg-primary\` with \`text-primary-foreground\`. The red fill is \`bg-destructive-fill\` with \`text-destructive-foreground\`.
- If no token fits, say so and propose one. Do not write the value into the screen.

## Colors
| Token | Purpose | Class | Light | Dark | Figma variable | Source |
|---|---|---|---|---|---|---|
${rows('color', (name) => `${same(colors[name].light)} | ${same(colors[name].dark)}`)}

## Fonts
Geist has one file per weight. Use \`Text\` with its \`variant\`, or one of these classes. \`font-bold\` and \`fontWeight\` do not work on Android.

| Token | Purpose | Class | File | Figma variable | Source |
|---|---|---|---|---|---|
${rows('font', (name) => FONTS[name])}

## Text sizes
| Token | Purpose | Class | Size / line height | Figma variable | Source |
|---|---|---|---|---|---|
${rows('text', (name, t) => `${t['font-size'].$value.value} / ${t['line-height'].$value.value}`)}

## Radius
\`rounded-full\` is for circles and pills.

| Token | Purpose | Class | Value | Figma variable | Source |
|---|---|---|---|---|---|
${rows('radius', (name, t) => t.$value.value)}

## Shadows
| Token | Purpose | Class | Layers: x, y, blur, spread | Figma variable | Source |
|---|---|---|---|---|---|
${rows('shadow', (name, t) => t.$value.map((l) => [l.offsetX, l.offsetY, l.blur, l.spread].map((v) => v.value).join(' ')).join(', '))}

## Sizes and spacing
| Token | Purpose | Class | Value | Figma variable | Source |
|---|---|---|---|---|---|
${rows('size', (name, t) => t.$value.value)}

Spacing is the number in the class times 4, the same as \`spacing/*\` in Figma: \`p-4\` is 16, \`gap-2\` is 8.

## Figma colors the code leaves out
| Figma variable | Why |
|---|---|
${Object.keys(figma.color).filter((name) => !inCode.has(name)).map((name) => `| \`${name}\` | ${LEFT_OUT.find(([pattern]) => pattern.test(name))?.[1] ?? ''} |`).join('\n')}
`;

const outputs = { 'src/theme.css': css, 'tokens/tokens.json': `${JSON.stringify(tokens, null, 2)}\n`, 'docs/tokens.md': docs };
const fileOf = (path) => new URL(`../${path}`, import.meta.url);
const checking = process.argv.includes('--check');
if (checking) {
  for (const [path, text] of Object.entries(outputs)) {
    if (!existsSync(fileOf(path)) || readFileSync(fileOf(path), 'utf8') !== text) problems.push(`${path} is out of date or was edited by hand. Run npm run build:theme.`);
  }
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
if (!checking) for (const [path, text] of Object.entries(outputs)) writeFileSync(fileOf(path), text);
console.log(`${checking ? 'Tokens match the Figma snapshot' : 'Wrote theme.css, tokens.json and tokens.md'}: ${Object.keys(colors).length} colors in light and dark.`);
