// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=118-2690
// source=packages/mobile-ui/src/components/divider/divider.tsx
// component=Divider
import figma from 'figma';

const layer = figma.selectedInstance;
const orientation = layer.getEnum('Orientation', { vertical: ' orientation="vertical"' }) ?? '';

export default {
  id: 'divider',
  example: figma.code`<Divider${orientation} />`,
  imports: ["import { Divider } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
