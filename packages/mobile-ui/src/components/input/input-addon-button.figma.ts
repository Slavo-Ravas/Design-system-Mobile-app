// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=20975-15092
// source=packages/mobile-ui/src/components/input/input-addons.tsx
// component=InputAddonButton
import figma from 'figma';

const layer = figma.selectedInstance;
const variant = layer.getEnum('Variant', { outline: ' variant="outline"', ghost: ' variant="ghost"' }) ?? '';
const disabled = layer.getEnum('State', { disabled: ' disabled' }) ?? '';

export default {
  id: 'input-addon-button',
  example: figma.code`<InputAddonButton buttonText="${layer.getString('Button Text')}"${variant}${disabled} onPress={() => {}} />`,
  imports: ["import { InputAddonButton } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
