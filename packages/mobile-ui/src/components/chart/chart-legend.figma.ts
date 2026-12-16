// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=449-7467
// source=packages/mobile-ui/src/components/chart/chart-parts.tsx
// component=ChartLegend
import figma from 'figma';

export default {
  id: 'chart-legend',
  example: figma.code`<ChartLegend items={[{ label: "Desktop" }, { label: "Mobile" }]} />`,
  imports: ["import { ChartLegend } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
