// Turns the Figma snapshot into src/theme.css. Run `npm run build:theme` after refreshing the snapshot.
import { readFileSync, writeFileSync } from 'node:fs';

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

writeFileSync(
  new URL('../src/theme.css', import.meta.url),
  `/* Generated from tokens/figma-variables.json by scripts/build-theme.mjs. Do not edit by hand. */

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
  --spacing-control: 48px;

  /* Sonner in Figma has a shadow of its own, outside the shadow styles. */
  --shadow-toast: 0 4px 12px -1px #0000001a;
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
`,
);
console.log(`theme.css: ${Object.keys(colors).length} colors in light and dark`);
