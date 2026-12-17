// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=523-7181
// source=packages/mobile-ui/src/components/chart/pie-chart.tsx
// component=PieChart
import figma from 'figma';

const layer = figma.selectedInstance;
const type = layer.getEnum('Type', { label: 'labels="outside"' });
const props = [type, layer.getBoolean('Show Legend') ? false : 'showLegend={false}'].filter(Boolean);

export default {
  id: 'pie-chart',
  example: figma.code`<PieChart
  accessibilityLabel="Visitors by browser"
  data={[{ label: "Chrome", value: 275 }, { label: "Safari", value: 200 }]}
  ${props.join(' ')}
/>`,
  imports: ["import { PieChart } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
