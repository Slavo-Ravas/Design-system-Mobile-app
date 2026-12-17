import { defineConfig, globalIgnores } from 'eslint/config';
import expo from 'eslint-config-expo/flat.js';

import mobileUi from './packages/mobile-ui/eslint/index.js';

export default defineConfig([
  globalIgnores(['**/node_modules', '**/.expo', '**/dist', 'apps/mobile/ios', 'apps/mobile/android', '**/storybook.requires.ts', '**/uniwind-types.d.ts', '**/*.figma.ts', '**/*.template.js']),
  expo,
  {
    // The library holds tokens and UI only, and takes every value from the tokens.
    files: ['packages/mobile-ui/src/**/*.{ts,tsx}'],
    ignores: ['packages/mobile-ui/src/eslint-plugin.test.ts'],
    rules: {
      'no-restricted-imports': ['error', {
        patterns: [
          { group: ['expo-router', '@react-navigation/*'], message: 'Navigation belongs in the app.' },
          { group: ['@tanstack/*', 'zustand', 'zustand/*'], message: 'Data and app state belong in the app.' },
        ],
      }],
      'no-restricted-syntax': ['error',
        { selector: 'Literal[value=/#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})\\b/i]', message: 'Use a color token instead of a hex value.' },
        { selector: 'Literal[value=/(^|\\s|:)[a-z-]+-\\[/]', message: 'Use a token class instead of an arbitrary [value].' },
        { selector: 'TemplateElement[value.raw=/(^|\\s|:)[a-z-]+-\\[/]', message: 'Use a token class instead of an arbitrary [value].' },
        { selector: 'Literal[value=/(^|\\s)(bg|text|border|ring)-(white|black|(gray|neutral|red|green|blue|orange|yellow|sky)-\\d+)/]', message: 'Use a semantic token such as bg-primary, not a palette color.' },
        { selector: 'Literal[value=/hover:/]', message: 'There is no hover on mobile.' },
        { selector: 'JSXOpeningElement[name.name=/^(div|span|button|p|img|input)$/]', message: 'Use React Native elements.' },
      ],
    },
  },
  // Rules for apps. An app in another repository imports them from '@vacuumlabs/mobile-ui/eslint'.
  ...mobileUi.configs.recommended.map((config) => ({ ...config, files: ['apps/**/src/**/*.{ts,tsx}'] })),
]);
