// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18399-35018
// source=packages/mobile-ui/src/components/calendar/time-presets.tsx
// component=TimePresets
import figma from 'figma';

export default {
  id: 'time-presets',
  example: figma.code`<TimePresets accessibilityLabel="Time" times={["9:00", "9:30", "10:00"]} value={time} onValueChange={setTime} />`,
  imports: ["import { TimePresets } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
