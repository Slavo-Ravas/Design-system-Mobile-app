// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=37-58
// source=packages/mobile-ui/src/components/code/code.tsx
// component=InlineCode
import figma from 'figma';

const layer = figma.selectedInstance;

export default {
  id: 'inline-code',
  example: figma.code`<InlineCode text="${layer.getString('Text')}" />`,
  imports: ["import { InlineCode } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
