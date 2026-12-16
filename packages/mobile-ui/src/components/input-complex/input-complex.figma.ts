// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=20987-1172
// source=packages/mobile-ui/src/components/input-complex/input-complex.tsx
// component=InputComplex
import figma from 'figma';

const layer = figma.selectedInstance;
const variant = layer.getPropertyValue('Variant');
const props = [
  `label="${layer.getString('Label:')}"`,
  layer.getBoolean('Prefix') && 'prefix="+421"',
  layer.getBoolean('Suffix') && 'suffix="€"',
  (variant === 'Disabled' || variant === 'Disabled (Filled)') && 'disabled',
  variant === 'Error' && 'error',
  'value={value} onChangeText={setValue}',
].filter(Boolean);

export default {
  id: 'input-complex',
  example: figma.code`<InputComplex ${props.join(' ')} />`,
  imports: ["import { InputComplex } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
