// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=21034-1080
// source=packages/mobile-ui/src/components/chip/chip.tsx
// component=Chip
import figma from 'figma';

const layer = figma.selectedInstance;
const iconName = (property: string) => {
  const icon = layer.getInstanceSwap(property);
  return icon && icon.type === 'INSTANCE' ? icon.name.replace(/^Icon \/ ?/, '') : undefined;
};
const icon = layer.getBoolean('Icon') ? iconName('Icon:') : undefined;
const icons = icon ? [icon] : [];
const props = [
  layer.getBoolean('Label') ? `label="${layer.getString('Label:')}"` : 'accessibilityLabel="Describe the filter"',
  icon && `icon={${icon}}`,
  layer.getEnum('Variant', { Secondary: 'variant="secondary"' }),
  'selected={selected} onSelectedChange={setSelected}',
].filter(Boolean);

export default {
  id: 'chip',
  example: figma.code`<Chip ${props.join(' ')} />`,
  imports: ["import { Chip } from '@vacuumlabs/mobile-ui';", ...(icons.length ? [`import { ${icons.join(', ')} } from 'lucide-react-native';`] : [])],
  metadata: { nestable: true },
};
