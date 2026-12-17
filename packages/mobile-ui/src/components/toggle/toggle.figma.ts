// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=124-27
// source=packages/mobile-ui/src/components/toggle/toggle.tsx
// component=Toggle
import figma from 'figma';

const layer = figma.selectedInstance;
const iconName = (property: string) => {
  const icon = layer.getInstanceSwap(property);
  return icon && icon.type === 'INSTANCE' ? icon.name.replace(/^Icon \/ ?/, '') : undefined;
};
const icon = layer.getBoolean('Show Icon') ? iconName('Icon') : undefined;
const icons = icon ? [icon] : [];
const props = [
  layer.getBoolean('Show Text') ? `toggleText="${layer.getString('Toggle Text')}"` : 'accessibilityLabel="Describe the setting"',
  icon && `icon={${icon}}`,
  layer.getEnum('Variant', { outline: 'variant="outline"' }),
  layer.getEnum('Size', { sm: 'size="sm"', lg: 'size="lg"' }),
  layer.getEnum('State', { disabled: 'disabled' }),
  'pressed={pressed} onPressedChange={setPressed}',
].filter(Boolean);

export default {
  id: 'toggle',
  example: figma.code`<Toggle ${props.join(' ')} />`,
  imports: ["import { Toggle } from '@vacuumlabs/mobile-ui';", ...(icons.length ? [`import { ${icons.join(', ')} } from 'lucide-react-native';`] : [])],
  metadata: { nestable: true },
};
