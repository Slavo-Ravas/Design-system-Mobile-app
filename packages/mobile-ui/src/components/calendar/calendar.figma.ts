// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=17179-197284
// source=packages/mobile-ui/src/components/calendar/calendar.tsx
// component=Calendar
import figma from 'figma';

const layer = figma.selectedInstance;
const extra = layer.getEnum('Type', {
  'Month and Year Selector': ' monthAndYearSelector',
  'Range Calendar': ' mode="range"',
  'Range Calendar - 3 columns': ' mode="range" numberOfMonths={3}',
});

export default {
  id: 'calendar',
  example: figma.code`<Calendar${extra ?? ''} value={date} onValueChange={setDate} weekStartsOn={1} />`,
  imports: ["import { Calendar } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
