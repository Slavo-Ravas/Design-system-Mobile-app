// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=520-6888
// source=packages/mobile-ui/src/components/chart/line-chart.tsx
// component=LineChart
import figma from 'figma';

const layer = figma.selectedInstance;
const type = layer.getEnum('Type', { linear: 'curve="linear"', step: 'curve="step"', dots: 'showDots', 'dots-colors': 'colorByItem', label: 'showValues' });
const props = [type, layer.getBoolean('Show Grid') ? false : 'showGrid={false}', layer.getBoolean('Show Legend') ? false : 'showLegend={false}'].filter(
  Boolean
);

export default {
  id: 'line-chart',
  example: figma.code`<LineChart
  accessibilityLabel="Visitors by month"
  data={data}
  series={[{ label: "Visitors" }]}
  ${props.join(' ')}
/>`,
  imports: ["import { LineChart } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
