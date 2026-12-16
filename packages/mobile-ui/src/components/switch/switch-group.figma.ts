// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18684-180466
// source=packages/mobile-ui/src/components/switch/switch-group.tsx
// component=SwitchGroup
import figma from 'figma';

export default {
  id: 'switch-group',
  example: figma.code`<SwitchGroup accessibilityLabel="Notifications">
  <Switch label="E-mail" checked={email} onCheckedChange={setEmail} />
</SwitchGroup>`,
  imports: ["import { Switch, SwitchGroup } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
