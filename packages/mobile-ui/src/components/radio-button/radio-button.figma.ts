// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=65-326
// source=packages/mobile-ui/src/components/radio-button/radio-button.tsx
// component=RadioButton
import figma from 'figma';

const layer = figma.selectedInstance;
const props = [
  'value="first"',
  layer.getBoolean('Show Label') ? `label="${layer.getString('Label:')}"` : 'accessibilityLabel="Say what it turns on"',
  layer.getBoolean('Show Description') && `description="${layer.getString('Description:')}"`,
  layer.getEnum('Box', { True: 'box' }),
  layer.getEnum('Control', { Right: 'controlPosition="right"' }),
  
].filter(Boolean);

export default {
  id: 'radio-button',
  example: figma.code`<RadioGroup accessibilityLabel="The question" value={value} onValueChange={setValue}>
  <RadioButton
    ${props.join('\n    ')}
  />
</RadioGroup>`,
  imports: ["import { RadioButton, RadioGroup } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
