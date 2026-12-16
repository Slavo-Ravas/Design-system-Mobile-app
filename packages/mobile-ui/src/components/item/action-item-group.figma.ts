// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=20981-20757
// source=packages/mobile-ui/src/components/item/item.tsx
// component=ActionItemGroup
import figma from 'figma';

export default {
  id: 'action-item-group',
  example: figma.code`<ActionItemGroup>
  <ActionItem icon={User} title="Profile" onPress={() => {}} />
  <ActionItem icon={Settings} title="Settings" onPress={() => {}} />
</ActionItemGroup>`,
  imports: ["import { ActionItem, ActionItemGroup } from '@vacuumlabs/mobile-ui';", "import { Settings, User } from 'lucide-react-native';"],
  metadata: { nestable: true },
};
