// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=60-450
// source=packages/mobile-ui/src/components/switch/switch.tsx
// component=Switch
import figma from 'figma';

const layer = figma.selectedInstance;
const props = [
  
  layer.getBoolean('Show Label') ? `label="${layer.getString('Label:')}"` : 'accessibilityLabel="Say what it turns on"',
  layer.getBoolean('Show Description') && `description="${layer.getString('Description:')}"`,
  layer.getEnum('Type', { Box: 'box' }),
  layer.getEnum('Toggle', { Right: 'controlPosition="right"' }),
  'checked={checked}',
  'onCheckedChange={setChecked}',
].filter(Boolean);

export default {
  id: 'switch',
  example: figma.code`<Switch
  ${props.join('\n  ')}
/>`,
  imports: ["import { Switch } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
