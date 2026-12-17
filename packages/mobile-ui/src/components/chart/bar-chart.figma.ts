// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=449-7503
// source=packages/mobile-ui/src/components/chart/bar-chart.tsx
// component=BarChart
import figma from 'figma';

const layer = figma.selectedInstance;
const type = layer.getEnum('Type', {
  label: 'showValues',
  stacked: 'stacked',
  active: 'activeIndex={1}',
  horizontal: 'orientation="horizontal"',
  'custom-label': 'orientation="horizontal" showValues labelsInside',
  mixed: 'orientation="horizontal" colorByItem',
});
const props = [type, layer.getBoolean('Show Grid') ? false : 'showGrid={false}', layer.getBoolean('Show Legend') ? false : 'showLegend={false}'].filter(
  Boolean
);

export default {
  id: 'bar-chart',
  example: figma.code`<BarChart
  accessibilityLabel="Visitors by month"
  data={data}
  series={[{ label: "Visitors" }]}
  ${props.join(' ')}
/>`,
  imports: ["import { BarChart } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
