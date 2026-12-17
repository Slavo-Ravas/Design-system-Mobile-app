// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=524-3257
// source=packages/mobile-ui/src/components/chart/radar-chart.tsx
// component=RadarChart
import figma from 'figma';

const layer = figma.selectedInstance;
const type = layer.getEnum('Type', {
  dots: 'showDots',
  'lines-only': 'filled={false}',
  'grid-filled': 'gridFilled',
  'grid-circle': 'grid="circle" showDots',
  'no-lines': 'grid="circle" showAxes={false} showDots',
  'grid-circle-filled': 'grid="circle" gridFilled',
});
const props = [
  type,
  layer.getBoolean('Show Radius Axis') ? false : 'showScale={false}',
  layer.getBoolean('Show Grid') ? false : 'grid="none"',
  layer.getBoolean('Show Legend') ? false : 'showLegend={false}',
].filter(Boolean);

export default {
  id: 'radar-chart',
  example: figma.code`<RadarChart
  accessibilityLabel="Visitors by month"
  data={data}
  series={[{ label: "Visitors" }]}
  ${props.join(' ')}
/>`,
  imports: ["import { RadarChart } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
