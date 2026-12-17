// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=334-4051
// source=packages/mobile-ui/src/components/date-picker/date-picker.tsx
// component=DatePicker
import figma from 'figma';

const layer = figma.selectedInstance;
const disabled = layer.getEnum('State', { disabled: ' disabled' }) ?? '';
const right = layer.getEnum('Type', { 'icon-right': ' iconPosition="right"' }) ?? '';

export default {
  id: 'date-picker',
  example: figma.code`<DatePicker title="Date"${right}${disabled} value={date} onValueChange={setDate} />`,
  imports: ["import { DatePicker } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
