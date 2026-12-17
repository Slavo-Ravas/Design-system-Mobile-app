// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18684-15220
// source=packages/mobile-ui/src/components/field/field.tsx
// component=Field
import figma from 'figma';

const layer = figma.selectedInstance;
const invalid = layer.getEnum('Data Invalid', { true: true, false: false });
const helper = layer.getBoolean('Description') ? layer.getString('Helper Text:') : undefined;
const props = [
  layer.getBoolean('Label') && `label="${layer.getString('Label Text')}"`,
  helper && `${invalid ? 'errorText' : 'description'}="${helper}"`,
  layer.getBoolean('Link') && `linkText="${layer.getString('Link Text')}"`,
].filter(Boolean);

export default {
  id: 'field',
  example: figma.code`<Field
  ${props.join('\n  ')}
>
  <Input />
</Field>`,
  imports: ["import { Field, Input } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
