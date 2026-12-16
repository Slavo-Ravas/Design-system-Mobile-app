// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=523-9062
// source=packages/mobile-ui/src/components/chart/pie-chart.tsx
// component=PieChart
import figma from 'figma';

const layer = figma.selectedInstance;
const props = ['variant="donut" activeIndex={active} onActiveIndexChange={setActive}'].filter(Boolean);

export default {
  id: 'interactive-donut-chart',
  example: figma.code`<PieChart
  accessibilityLabel="Visitors by browser"
  data={[{ label: "Chrome", value: 275 }, { label: "Safari", value: 200 }]}
  ${props.join(' ')}
/>`,
  imports: ["import { PieChart } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
