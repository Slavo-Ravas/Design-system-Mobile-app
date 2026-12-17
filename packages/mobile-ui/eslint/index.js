// Lint rules for apps built with @vacuumlabs/mobile-ui. They turn the rules of CLAUDE.md into errors,
// so a person or an agent hears about a mistake at once.
//
//   // eslint.config.mjs of the app
//   import mobileUi from '@vacuumlabs/mobile-ui/eslint';
//   export default [...mobileUi.configs.recommended];

const COLORS = 'slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|black|white';
const COLOR_CLASSES = 'bg|text|border(?:-[trblxy])?|ring|fill|stroke|from|to|via|outline|shadow|accent|caret|placeholder';

/** What stands in for an element of React Native. */
const INSTEAD = {
  ActivityIndicator: 'Spinner', Button: 'Button', Modal: 'BottomSheet', Switch: 'Switch', Text: 'Text', TextInput: 'Input, Textarea or SearchInput',
  TouchableHighlight: 'Button, Item or ActionItem', TouchableOpacity: 'Button, Item or ActionItem', TouchableWithoutFeedback: 'Button, Item or ActionItem',
  ToastAndroid: 'toast()',
};
/** Packages that a component of the library already wraps. */
const WRAPPED = [
  [/^@gorhom\/bottom-sheet/, 'BottomSheet'],
  [/^@react-native-community\/datetimepicker/, 'DatePicker or TimePicker'],
  [/^@rn-primitives\//, 'the component of the library that wraps it'],
  [/^react-native-svg/, 'Icon with lucide-react-native, or the icon sets of the library'],
  [/^@vacuumlabs\/mobile-ui\/(?:src|docs|tokens)(?:\/|$)/, 'the import from @vacuumlabs/mobile-ui'],
];
const CLASS_FUNCTIONS = new Set(['cn', 'clsx', 'cva', 'twMerge', 'tv']);

/** Is this text a list of classes: `className`, `contentContainerClassName`, or an argument of cn() and cva()? */
function inClasses(node) {
  for (let p = node.parent; p; p = p.parent) {
    if (p.type === 'JSXAttribute') return /className$/i.test(p.name.name);
    if (p.type === 'CallExpression' && CLASS_FUNCTIONS.has(p.callee.name)) return true;
    if (p.type === 'Property' && /className$/i.test(p.key.name ?? p.key.value ?? '')) return true;
    if (p.type === 'VariableDeclarator') return /class(es|name)?$/i.test(p.id.name ?? '');
    if (p.type === 'Program' || p.type.includes('Function')) return false;
  }
  return false;
}

const texts = (visit) => ({
  Literal: (node) => typeof node.value === 'string' && visit(node, node.value),
  TemplateElement: (node) => visit(node, node.value.cooked ?? node.value.raw),
});
const rule = (messages, create) => ({ meta: { type: 'problem', schema: [], messages }, create });
const classRule = (pattern, message) => rule({ bad: message }, (context) => texts((node, text) => {
  if (inClasses(node)) for (const [value] of text.matchAll(pattern)) context.report({ node, messageId: 'bad', data: { value } });
}));
const keyOf = (node) => node.key?.name ?? node.key?.value;

const rules = {
  'use-library-components': rule({ bad: 'Use {{instead}} from @vacuumlabs/mobile-ui instead of {{name}} from react-native.' }, (context) => ({
    ImportDeclaration(node) {
      if (node.source.value !== 'react-native' || node.importKind === 'type') return;
      for (const item of node.specifiers) {
        const name = item.imported?.name;
        if (item.importKind !== 'type' && Object.hasOwn(INSTEAD, name ?? '')) context.report({ node: item, messageId: 'bad', data: { name, instead: INSTEAD[name] } });
      }
    },
  })),
  'no-wrapped-packages': rule({ bad: 'Do not import {{source}} in the app. Use {{instead}}.' }, (context) => {
    const check = (node) => {
      const source = node.source?.value;
      const found = typeof source === 'string' && node.importKind !== 'type' && WRAPPED.find(([pattern]) => pattern.test(source));
      if (found) context.report({ node, messageId: 'bad', data: { source, instead: found[1] } });
    };
    return { ImportDeclaration: check, ExportNamedDeclaration: check, ExportAllDeclaration: check };
  }),
  'no-web-elements': rule({ bad: '<{{name}}> is a web element and crashes the app. Use View, Text or a component of the library.' }, (context) => ({
    JSXOpeningElement(node) {
      const name = node.name.type === 'JSXIdentifier' && node.name.name;
      if (name && /^[a-z]/.test(name)) context.report({ node, messageId: 'bad', data: { name } });
    },
  })),
  'no-hardcoded-colors': rule({ bad: 'Hard-coded color {{value}}. Use a token class such as bg-primary, see docs/tokens.md of the library.' }, (context) => texts((node, text) => {
    for (const [value] of text.matchAll(/(?<![\w/&])#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})\b|\b(?:rgba?|hsla?|oklch|oklab)\(/gi)) {
      // "Order #123" is a number, not a color.
      if (/^#\d{3,4}$/.test(value) && text.trim() !== value) continue;
      context.report({ node, messageId: 'bad', data: { value } });
    }
  })),
  'no-palette-colors': classRule(new RegExp(`(?<![\\w-])(?:${COLOR_CLASSES})-(?:${COLORS})(?:-\\d{2,3})?(?![\\w-])`, 'g'), 'Tailwind color {{value}}. Use a token class such as bg-primary or text-muted-foreground.'),
  'no-arbitrary-values': classRule(/(?<![\w-])-?[a-z][\w-]*-\[[^\]\s]+\](?!:)/g, 'Made-up value {{value}}. Use the scale (p-3, text-sm, rounded-md) or a token class.'),
  'no-dark-overrides': classRule(new RegExp(`\\bdark:(?:${COLOR_CLASSES})-[\\w/-]+`, 'g'), '{{value}}: tokens change in dark mode by themselves. Remove it.'),
  'no-hover': classRule(/(?<![\w-])(?:group-)?hover:[\w/-]+/g, '{{value}}: there is no hover on a phone. Use active: for the pressed state.'),
  'no-font-weight': rule({ bad: '{{value}} does not work on Android, because Geist has one file per weight. Use Text with variant, or font-sans-medium, font-sans-semibold, font-sans-bold.' }, (context) => ({
    ...texts((node, text) => {
      if (inClasses(node)) for (const [value] of text.matchAll(/(?<![\w-])font-(?:thin|extralight|light|normal|medium|semibold|bold|extrabold|black)(?![\w-])/g)) context.report({ node, messageId: 'bad', data: { value } });
    }),
    Property(node) {
      if (/^font(Weight|Family)$/.test(keyOf(node))) context.report({ node, messageId: 'bad', data: { value: keyOf(node) } });
    },
  })),
  'keep-font-scaling': rule({ bad: 'Never turn off font scaling. People who need larger text would not be able to read it.' }, (context) => ({
    JSXAttribute(node) {
      if (node.name.name === 'allowFontScaling' && node.value?.expression?.value === false) context.report({ node, messageId: 'bad' });
    },
  })),
};

const plugin = { meta: { name: '@vacuumlabs/mobile-ui/eslint' }, rules, configs: {} };
plugin.configs.recommended = [{
  name: '@vacuumlabs/mobile-ui/recommended',
  files: ['**/*.{js,jsx,ts,tsx}'],
  plugins: { 'mobile-ui': plugin },
  rules: Object.fromEntries(Object.keys(rules).map((name) => [`mobile-ui/${name}`, 'error'])),
}];

module.exports = plugin;
