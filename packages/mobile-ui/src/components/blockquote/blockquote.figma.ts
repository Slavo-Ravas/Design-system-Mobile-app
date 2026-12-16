// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=26-245
// source=packages/mobile-ui/src/components/blockquote/blockquote.tsx
// component=Blockquote
import figma from 'figma';

const layer = figma.selectedInstance;

export default {
  id: 'blockquote',
  example: figma.code`<Blockquote text="${layer.getString('Text')}" />`,
  imports: ["import { Blockquote } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
