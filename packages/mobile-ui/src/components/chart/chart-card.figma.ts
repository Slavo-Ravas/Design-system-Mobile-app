// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=579-7003
// source=packages/mobile-ui/src/components/chart/chart-parts.tsx
// component=ChartCard
import figma from 'figma';

const layer = figma.selectedInstance;

export default {
  id: 'chart-card',
  example: figma.code`<ChartCard
  title="Visitors"
  footerText="${layer.getString('Footer Text')}"
  footerDescription="${layer.getString('Footer Descripion Text')}"
>
  <BarChart accessibilityLabel="Visitors by month" data={data} series={series} />
</ChartCard>`,
  imports: ["import { BarChart, ChartCard } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
