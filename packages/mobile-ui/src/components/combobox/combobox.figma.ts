// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=430-4114
// source=packages/mobile-ui/src/components/combobox/combobox.tsx
// component=Combobox
import figma from 'figma';

const layer = figma.selectedInstance;
const disabled = layer.getEnum('State', { Disabled: ' disabled' }) ?? '';

export default {
  id: 'combobox',
  example: figma.code`<Field label="City">
  <Combobox options={cities} placeholder="${layer.getString('Text')}"${disabled} value={city} onValueChange={setCity} />
</Field>`,
  imports: ["import { Combobox, Field } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
