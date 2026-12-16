// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=20956-23511
// source=packages/mobile-ui/src/components/textarea/textarea.tsx
// component=Textarea
import figma from 'figma';

const layer = figma.selectedInstance;
const state = layer.getEnum('State', { Disabled: ' disabled', Error: ' error' }) ?? '';
const top = layer.getBoolean('Addon (block-start)') ? '\n  topAddon={<Text variant="muted">Note</Text>}' : '';
const bottom = layer.getBoolean('Addon (block-end)') ? '\n  bottomAddon={<Text variant="muted">0/280</Text>}' : '';

export default {
  id: 'textarea-addons',
  example: figma.code`<Textarea
  accessibilityLabel="Message"
  placeholder="${layer.getString('Placeholder Text')}"${state}${top}${bottom}
/>`,
  imports: ["import { Text, Textarea } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
