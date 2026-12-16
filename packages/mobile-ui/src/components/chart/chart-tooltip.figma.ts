// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=523-8354
// source=packages/mobile-ui/src/components/chart/chart-parts.tsx
// component=ChartTooltip
import figma from 'figma';

const layer = figma.selectedInstance;
const header = layer.getBoolean('Show Header') ? ` header="${layer.getString('Header')}"` : '';
const total = layer.getBoolean('Show Footer') ? ' total={{ label: "Total", value: "266" }}' : '';

export default {
  id: 'chart-tooltip',
  example: figma.code`<ChartTooltip${header} items={[{ label: "Desktop", value: "186" }]}${total} />`,
  imports: ["import { ChartTooltip } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
