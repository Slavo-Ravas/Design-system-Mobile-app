// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=17100-29935
// source=packages/mobile-ui/src/components/avatar/avatar.tsx
// component=Avatar
import figma from 'figma';

const layer = figma.selectedInstance;
const size = layer.getPropertyValue('Size');
const image = layer.getEnum('Type', { Image: true, Fallback: false });
const props = [image && 'source={photo}', `fallbackText="${image ? 'JN' : layer.getString('Fallback Text')}"`, size !== '10' && `size={${size}}`].filter(
  Boolean
);

export default {
  id: 'avatar',
  example: figma.code`<Avatar ${props.join(' ')} />`,
  imports: ["import { Avatar } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
