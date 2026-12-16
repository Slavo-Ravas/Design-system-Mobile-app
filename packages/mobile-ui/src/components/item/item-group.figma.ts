// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18672-218902
// source=packages/mobile-ui/src/components/item/item.tsx
// component=ItemGroup
import figma from 'figma';

export default {
  id: 'item-group',
  example: figma.code`<ItemGroup>
  <Item title="First" />
  <Item title="Second" />
</ItemGroup>`,
  imports: ["import { Item, ItemGroup } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
