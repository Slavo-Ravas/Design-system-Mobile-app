// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=46-112
// source=packages/mobile-ui/src/components/checkbox/checkbox.tsx
// component=Checkbox
import figma from 'figma';

const layer = figma.selectedInstance;
const props = [
  
  layer.getBoolean('Show Label') ? `label="${layer.getString('Label:')}"` : 'accessibilityLabel="Say what it turns on"',
  layer.getBoolean('Show Description') && `description="${layer.getString('Description:')}"`,
  layer.getEnum('Box', { True: 'box' }),
  layer.getEnum('Checkbox', { Right: 'controlPosition="right"' }),
  layer.getEnum('State', { Disabled: 'disabled' }),
  'checked={checked}',
  'onCheckedChange={setChecked}',
].filter(Boolean);

export default {
  id: 'checkbox',
  example: figma.code`<Checkbox
  ${props.join('\n  ')}
/>`,
  imports: ["import { Checkbox } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
