// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18597-81812
// source=packages/mobile-ui/src/components/scroll-area/scroll-area.tsx
// component=ScrollArea
import figma from 'figma';

export default {
  id: 'scroll-area-horizontal',
  example: figma.code`<ScrollArea orientation="horizontal">{photos}</ScrollArea>`,
  imports: ["import { ScrollArea } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
