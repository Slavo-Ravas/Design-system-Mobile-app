// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=345-11530
// source=packages/mobile-ui/src/components/select/select.tsx
// component=Select
import figma from 'figma';

const layer = figma.selectedInstance;
const placeholder = layer.getString('Placeholder');
const state = layer.getEnum('State', { disabled: '\n  disabled' }) ?? '';
const swapped = layer.getBoolean('Show Icon') ? layer.getInstanceSwap('Icon') : undefined;
const iconName = swapped && swapped.type === 'INSTANCE' ? swapped.name.replace(/^Icon \/ ?/, '') : undefined;
const icon = iconName ? `\n  icon={${iconName}}` : '';

export default {
  id: 'select',
  example: figma.code`<Select
  title="Name of the choice"
  placeholder="${placeholder}"${icon}${state}
  options={[{ value: 'first', label: 'First' }]}
  value={value}
  onValueChange={setValue}
/>`,
  imports: [
    "import { Select } from '@vacuumlabs/mobile-ui';",
    ...(iconName ? [`import { ${iconName} } from 'lucide-react-native';`] : []),
  ],
  metadata: { nestable: true },
};
