// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=26-160
// source=packages/mobile-ui/src/components/alert/alert.tsx
// component=Alert
import figma from 'figma';

const layer = figma.selectedInstance;
const variant = layer.getEnum('Variant', { Default: 'default', Success: 'success', Warning: 'warning', Error: 'error', Info: 'info' });
const props = [
  variant !== 'default' && `variant="${variant}"`,
  layer.getBoolean('Title') && `title="${layer.getString('Title:')}"`,
  layer.getBoolean('Description') && `description="${layer.getString('Description:')}"`,
  !layer.getBoolean('Icon') && 'icon={false}',
  layer.getBoolean('Button') && 'buttonText="Button"\n  onButtonPress={() => {}}',
].filter(Boolean);

export default {
  id: 'alert',
  example: figma.code`<Alert
  ${props.join('\n  ')}
/>`,
  imports: ["import { Alert } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
