// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=20981-20594
// source=packages/mobile-ui/src/components/item/item.tsx
// component=ActionItem
import figma from 'figma';

const layer = figma.selectedInstance;
const disabled = layer.getEnum('State', { Disabled: ' disabled' }) ?? '';

export default {
  id: 'action-item',
  example: figma.code`<ActionItem icon={Settings} title="Settings"${disabled} onPress={() => {}} />`,
  imports: ["import { ActionItem } from '@vacuumlabs/mobile-ui';", "import { Settings } from 'lucide-react-native';"],
  metadata: { nestable: true },
};
