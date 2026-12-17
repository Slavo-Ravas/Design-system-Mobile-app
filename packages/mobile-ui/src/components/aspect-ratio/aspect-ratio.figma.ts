// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=28-1540
// source=packages/mobile-ui/src/components/aspect-ratio/aspect-ratio.tsx
// component=AspectRatio
import figma from 'figma';

const layer = figma.selectedInstance;
// Figma writes the ratio with a dash (16-9), the code with a colon (16:9).
const ratio = String(layer.getPropertyValue('Ratio')).replace('-', ':');

export default {
  id: 'aspect-ratio',
  example: figma.code`<AspectRatio ratio="${String(ratio)}">
  <Image source={photo} className="size-full" />
</AspectRatio>`,
  imports: ["import { AspectRatio } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
