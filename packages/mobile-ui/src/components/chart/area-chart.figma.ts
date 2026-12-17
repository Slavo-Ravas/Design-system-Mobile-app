// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=517-111675
// source=packages/mobile-ui/src/components/chart/line-chart.tsx
// component=AreaChart
import figma from 'figma';

const layer = figma.selectedInstance;
const type = layer.getEnum('Type', { linear: 'curve="linear"', step: 'curve="step"', stacked: 'stacked', 'stacked-expanded': 'stacked="expanded"' });
const props = [
  type,
  layer.getEnum('Gradient', { true: 'gradient' }),
  layer.getBoolean('Show Grid') ? false : 'showGrid={false}',
  layer.getBoolean('Show Legend') ? false : 'showLegend={false}',
].filter(Boolean);

export default {
  id: 'area-chart',
  example: figma.code`<AreaChart
  accessibilityLabel="Visitors by month"
  data={data}
  series={[{ label: "Visitors" }]}
  ${props.join(' ')}
/>`,
  imports: ["import { AreaChart } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
