// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18597-81811
// source=packages/mobile-ui/src/components/scroll-area/scroll-area.tsx
// component=ScrollArea
import figma from 'figma';

export default {
  id: 'scroll-area',
  example: figma.code`<ScrollArea className="h-72">{rows}</ScrollArea>`,
  imports: ["import { ScrollArea } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
