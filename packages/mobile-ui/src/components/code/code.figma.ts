// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=40-330
// source=packages/mobile-ui/src/components/code/code.tsx
// component=Code
import figma from 'figma';

export default {
  id: 'code',
  example: figma.code`<Code text={source} />`,
  imports: ["import { Code } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
