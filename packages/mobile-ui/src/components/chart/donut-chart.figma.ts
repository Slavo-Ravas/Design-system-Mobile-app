// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=523-7880
// source=packages/mobile-ui/src/components/chart/pie-chart.tsx
// component=PieChart
import figma from 'figma';

const layer = figma.selectedInstance;
const type = layer.getEnum('Type', { stacked: 'variant="donut" innerData={innerData}', active: 'variant="donut" activeIndex={0}', basic: 'variant="donut"' });
const props = [
  type,
  layer.getBoolean('Show Text') && `centerText="${layer.getString('Donut Text')}" centerDescription="${layer.getString('Description Text')}"`,
].filter(Boolean);

export default {
  id: 'donut-chart',
  example: figma.code`<PieChart
  accessibilityLabel="Visitors by browser"
  data={[{ label: "Chrome", value: 275 }, { label: "Safari", value: 200 }]}
  ${props.join(' ')}
/>`,
  imports: ["import { PieChart } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
