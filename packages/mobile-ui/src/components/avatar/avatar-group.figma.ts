// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=17100-83077
// source=packages/mobile-ui/src/components/avatar/avatar.tsx
// component=AvatarGroup
import figma from 'figma';

export default {
  id: 'avatar-group',
  example: figma.code`<AvatarGroup avatars={[{ source: photo, fallbackText: "JN" }, { fallbackText: "AK" }]} />`,
  imports: ["import { AvatarGroup } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
