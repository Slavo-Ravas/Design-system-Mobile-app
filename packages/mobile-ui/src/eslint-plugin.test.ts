/** @jest-environment node */
import { Linter } from 'eslint';

import plugin from '../eslint';

const lint = (code: string) =>
  new Linter()
    .verify(code, [...plugin.configs.recommended, { files: ['**/*.js'], languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } } }], 'screen.js')
    .map((problem) => problem.ruleId?.replace('mobile-ui/', '') ?? problem.message);

describe('lint rules for apps', () => {
  it('leaves correct code alone', () => {
    expect(lint(`
      import { View, ScrollView, Platform } from 'react-native';
      import { Button, Text } from '@vacuumlabs/mobile-ui';
      import { Flag } from '@vacuumlabs/mobile-ui/flags';
      const a = <View className={cn('flex-1 bg-background p-4 -mt-2', ok && 'text-muted-foreground')}><Text variant="h2" className="font-sans-bold">Order #123</Text></View>;
      const b = <ScrollView contentContainerClassName="gap-4 bg-primary/50" style={{ opacity: 0.5 }} />;
      const c = { note: 'a white-labelled bold text-white product' };
    `)).toEqual([]);
  });

  it.each([
    ['use-library-components', "import { Text } from 'react-native';"],
    ['use-library-components', "import { TouchableOpacity as T } from 'react-native';"],
    ['no-wrapped-packages', "import Sheet from '@gorhom/bottom-sheet';"],
    ['no-wrapped-packages', "import Svg from 'react-native-svg';"],
    ['no-wrapped-packages', "import { Button } from '@vacuumlabs/mobile-ui/src/components/button/button';"],
    ['no-web-elements', 'const x = <div />;'],
    ['no-hardcoded-colors', "const x = <View style={{ backgroundColor: '#ff0000' }} />;"],
    ['no-hardcoded-colors', "const x = { color: '#333' };"],
    ['no-hardcoded-colors', "const x = { color: 'rgba(0, 0, 0, 0.5)' };"],
    ['no-hardcoded-colors', 'const x = <View className="bg-[#0c4a6e]" />;'],
    ['no-palette-colors', 'const x = <View className="bg-zinc-900" />;'],
    ['no-palette-colors', "const x = <View className={cn('border-t-blue-500', a)} />;"],
    ['no-palette-colors', 'const x = <View contentContainerClassName="bg-white/50" />;'],
    ['no-arbitrary-values', 'const x = <View className="p-[13px]" />;'],
    ['no-dark-overrides', 'const x = <View className="bg-card dark:bg-muted" />;'],
    ['no-hover', 'const x = <View className="hover:bg-muted" />;'],
    ['no-font-weight', 'const x = <Text className="font-bold" />;'],
    ['no-font-weight', "const x = <Text style={{ fontWeight: '700' }} />;"],
    ['keep-font-scaling', 'const x = <Text allowFontScaling={false} />;'],
  ])('%s catches %s', (rule, code) => {
    expect(lint(code)).toContain(rule);
  });
});
