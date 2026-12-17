// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=295-462
// source=packages/mobile-ui/src/components/skeleton/skeleton.tsx
// component=Skeleton
import figma from 'figma';

const layer = figma.selectedInstance;
const variant = layer.getEnum('Variant', { card: ' variant="card"', text: ' variant="text"' }) ?? '';

export default {
  id: 'skeleton',
  example: figma.code`<Skeleton${variant} />`,
  imports: ["import { Skeleton } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
