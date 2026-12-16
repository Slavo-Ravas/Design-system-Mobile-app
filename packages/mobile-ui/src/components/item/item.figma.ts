// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18672-198607
// source=packages/mobile-ui/src/components/item/item.tsx
// component=Item
import figma from 'figma';

const layer = figma.selectedInstance;
const props = [
  layer.getBoolean('Show Title') && `title="${layer.getString('Title Text')}"`,
  layer.getBoolean('Show Description') && `description="${layer.getString('Description Text')}"`,
  layer.getEnum('Variant', { Outline: 'variant="outline"', Muted: 'variant="muted"' }),
  layer.getEnum('Size', { Small: 'size="small"' }),
  layer.getBoolean('Show Media') && 'media={<ItemMedia icon={BadgeCheck} boxed />}',
  layer.getBoolean('Show Actions') && 'actions={<Button size="small" variant="outline" buttonText="Open" />}',
].filter(Boolean);

export default {
  id: 'item',
  example: figma.code`<Item
  ${props.join('\n  ')}
/>`,
  imports: ["import { Button, Item, ItemMedia } from '@vacuumlabs/mobile-ui';", "import { BadgeCheck } from 'lucide-react-native';"],
  metadata: { nestable: true },
};
