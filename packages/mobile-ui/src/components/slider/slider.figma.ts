// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=17382-13106
// source=packages/mobile-ui/src/components/slider/slider.tsx
// component=Slider
import figma from 'figma';

const layer = figma.selectedInstance;
const range = layer.getEnum('Range', { true: true, false: false });
const example = range ? `accessibilityLabel={['Lowest price', 'Highest price']} value={[25, 75]}` : 'accessibilityLabel="Volume" value={volume}';

export default {
  id: 'slider',
  example: figma.code`<Slider ${example} onValueChange={setValue} />`,
  imports: ["import { Slider } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
