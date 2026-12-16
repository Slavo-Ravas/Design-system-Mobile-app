// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=26-281
// source=packages/mobile-ui/src/components/list/list.tsx
// component=List
import figma from 'figma';

const layer = figma.selectedInstance;

export default {
  id: 'list',
  example: figma.code`<List items={["${layer.getString('Text')}"]} />`,
  imports: ["import { List } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
