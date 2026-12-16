// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18684-28064
// source=packages/mobile-ui/src/components/checkbox/checkbox-group.tsx
// component=CheckboxGroup
import figma from 'figma';

export default {
  id: 'checkbox-group',
  example: figma.code`<CheckboxGroup accessibilityLabel="Notifications">
  <Checkbox label="E-mail" checked={email} onCheckedChange={setEmail} />
  <Checkbox label="SMS" checked={sms} onCheckedChange={setSms} />
</CheckboxGroup>`,
  imports: ["import { Checkbox, CheckboxGroup } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
