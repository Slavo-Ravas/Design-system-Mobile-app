// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18692-40391
// source=packages/mobile-ui/src/components/field/field-separator.tsx
// component=FieldSeparator
import figma from 'figma';

const layer = figma.selectedInstance;
const text = layer.getBoolean('Show Text') ? ` text="${layer.getString('Text')}"` : '';

export default {
  id: 'field-separator',
  example: figma.code`<FieldSeparator${text} />`,
  imports: ["import { FieldSeparator } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
