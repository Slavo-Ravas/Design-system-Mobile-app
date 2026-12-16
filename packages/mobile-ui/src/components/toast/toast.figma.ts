// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18482-48401
// source=packages/mobile-ui/src/components/toast/toast.ts
// component=toast
import figma from 'figma';

const layer = figma.selectedInstance;
const props = [
  `title: "${layer.getString('Title Text')}"`,
  layer.getBoolean('Description') && `description: "${layer.getString('Description Text')}"`,
  layer.getBoolean('Icon') && 'type: "success"',
  layer.getBoolean('Action') && 'action: { label: "Undo", onPress: undo }',
].filter(Boolean);

export default {
  id: 'toast',
  example: figma.code`toast({ ${props.join(', ')} });`,
  imports: ["import { toast } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
