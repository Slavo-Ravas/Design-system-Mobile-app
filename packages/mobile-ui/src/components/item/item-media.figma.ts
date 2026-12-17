// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18672-6043
// source=packages/mobile-ui/src/components/item/item.tsx
// component=ItemMedia
import figma from 'figma';

const layer = figma.selectedInstance;
const media = layer.getEnum('Variant', {
  icon: '<ItemMedia icon={BadgeCheck} boxed />',
  image: '<ItemMedia image={photo} />',
  'icon-simple': '<ItemMedia icon={BadgeCheck} />',
  avatar: '<Avatar fallbackText="JN" />',
  avatargroup: '<AvatarGroup avatars={people} />',
});

export default {
  id: 'item-media',
  example: figma.code`${media}`,
  imports: ["import { Avatar, AvatarGroup, ItemMedia } from '@vacuumlabs/mobile-ui';", "import { BadgeCheck } from 'lucide-react-native';"],
  metadata: { nestable: true },
};
