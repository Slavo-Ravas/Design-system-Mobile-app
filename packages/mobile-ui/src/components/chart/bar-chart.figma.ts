// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=449-7503
// source=packages/mobile-ui/src/components/chart/bar-chart.tsx
// component=BarChart
import figma from 'figma';

const layer = figma.selectedInstance;
const type = layer.getEnum('Type', {
  Label: 'showValues',
  Stacked: 'stacked',
  Active: 'activeIndex={1}',
  Horizontal: 'orientation="horizontal"',
  'Custom Label': 'orientation="horizontal" showValues labelsInside',
  Mixed: 'orientation="horizontal" colorByItem',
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
