// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=28-1540
// source=packages/mobile-ui/src/components/aspect-ratio/aspect-ratio.tsx
// component=AspectRatio
import figma from 'figma';

const layer = figma.selectedInstance;
const ratio = layer.getPropertyValue('Ratio');

export default {
  id: 'aspect-ratio',
  example: figma.code`<AspectRatio ratio="${String(ratio)}">
  <Image source={photo} className="size-full" />
</AspectRatio>`,
  imports: ["import { AspectRatio } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
