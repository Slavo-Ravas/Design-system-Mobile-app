// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=20937-20966
// source=packages/mobile-ui/src/components/floating-button/floating-button.tsx
// component=FloatingButton
import figma from 'figma';

const layer = figma.selectedInstance;
const iconName = (property: string) => {
  const icon = layer.getInstanceSwap(property);
  return icon && icon.type === 'INSTANCE' ? icon.name.replace(/^Icon \/ ?/, '') : undefined;
};
const iconOnly = layer.getEnum('Variant', { 'with-label': false, icon: true });
const left = iconOnly || layer.getBoolean('Show Left Icon') ? iconName('Left Icon') ?? 'Plus' : undefined;
const right = !iconOnly && layer.getBoolean('Show Right Icon') ? iconName('Right Icon') : undefined;
const icons = [...new Set([left, right].filter(Boolean))].sort();
const props = [
  iconOnly ? 'accessibilityLabel="Describe the action"' : `buttonText="${layer.getString('Button Text')}"`,
  left && `leftIcon={${left}}`,
  right && `rightIcon={${right}}`,
  layer.getEnum('State', { disabled: 'disabled' }),
  'onPress={() => {}}',
].filter(Boolean);

export default {
  id: 'floating-button',
  example: figma.code`<FloatingButton ${props.join(' ')} />`,
  imports: ["import { FloatingButton } from '@vacuumlabs/mobile-ui';", ...(icons.length ? [`import { ${icons.join(', ')} } from 'lucide-react-native';`] : [])],
  metadata: { nestable: true },
};
