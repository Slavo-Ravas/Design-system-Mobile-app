// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=533-6153
// source=packages/mobile-ui/src/components/chart/radial-chart.tsx
// component=RadialChart
import figma from 'figma';

const layer = figma.selectedInstance;
const type = layer.getEnum('Type', {
  Grid: 'showGrid',
  Label: 'showLabels showLegend={false}',
  Text: 'max={400} centerText="200" centerDescription="Visitors"',
  Shape: 'max={400} thickness={16} centerText="200"',
  Stacked: 'stacked centerText="475"',
});
const props = [type].filter(Boolean);

export default {
  id: 'radial-chart',
  example: figma.code`<RadialChart
  accessibilityLabel="Visitors by browser"
  data={[{ label: "Chrome", value: 275 }, { label: "Safari", value: 200 }]}
  ${props.join(' ')}
/>`,
  imports: ["import { RadialChart } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
