// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=183-74
// source=packages/mobile-ui/src/components/textarea/textarea.tsx
// component=Textarea
import figma from 'figma';

const layer = figma.selectedInstance;
const placeholder = layer.getString('Placeholder Text');
const state = layer.getEnum('State', { disabled: ' disabled', error: ' error' }) ?? '';

export default {
  id: 'textarea',
  example: figma.code`<Textarea accessibilityLabel="Say what to enter" placeholder="${placeholder}"${state} />`,
  imports: ["import { Textarea } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
