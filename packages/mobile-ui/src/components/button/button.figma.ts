// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=37-931
// source=packages/mobile-ui/src/components/button/button.tsx
// component=Button
import figma from 'figma';

const button = figma.selectedInstance;

const size = button.getEnum('Size', { large: 'large', medium: 'medium', small: 'small' });
const variant = button.getEnum('Variant', {
  default: 'default',
  secondary: 'secondary',
  destructive: 'destructive',
  outline: 'outline',
  ghost: 'ghost',
  link: 'link',
});
const isIcon = button.getEnum('Version', { 'text-button': false, 'ico-button': true });
const state = button.getEnum('State', { disabled: 'disabled', loading: 'loading' });

// Figma icons are named "Icon / Send". In code that is the Lucide icon `Send`.
const iconName = (property: string) => {
  const icon = button.getInstanceSwap(property);
  return icon && icon.type === 'INSTANCE' ? icon.name.replace(/^Icon \/ ?/, '') : undefined;
};
const leftIcon = isIcon || button.getBoolean('Show Left Icon') ? iconName('Left Icon') : undefined;
const rightIcon = !isIcon && button.getBoolean('Show Right Icon') ? iconName('Right Icon') : undefined;

const props = [
  isIcon ? 'version="icon"' : `buttonText="${button.getString('Button Text')}"`,
  size !== 'large' && `size="${size}"`,
  variant !== 'default' && `variant="${variant}"`,
  leftIcon && `leftIcon={${leftIcon}}`,
  rightIcon && `rightIcon={${rightIcon}}`,
  isIcon && 'accessibilityLabel="Describe the action"',
  state,
  'onPress={() => {}}',
].filter(Boolean);

const icons = [...new Set([leftIcon, rightIcon].filter(Boolean))].sort();

export default {
  id: 'button',
  example: figma.code`<Button
  ${props.join('\n  ')}
/>`,
  imports: [
    "import { Button } from '@vacuumlabs/mobile-ui';",
    ...(icons.length ? [`import { ${icons.join(', ')} } from 'lucide-react-native';`] : []),
  ],
  metadata: { nestable: true },
};
