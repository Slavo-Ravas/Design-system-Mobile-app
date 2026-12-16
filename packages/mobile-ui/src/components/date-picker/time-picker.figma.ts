// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18415-7484
// source=packages/mobile-ui/src/components/date-picker/time-picker.tsx
// component=TimePicker
import figma from 'figma';

const layer = figma.selectedInstance;
const disabled = layer.getEnum('State', { Disabled: ' disabled' }) ?? '';

export default {
  id: 'time-picker',
  example: figma.code`<TimePicker title="Time"${disabled} value={time} onValueChange={setTime} />`,
  imports: ["import { TimePicker } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
