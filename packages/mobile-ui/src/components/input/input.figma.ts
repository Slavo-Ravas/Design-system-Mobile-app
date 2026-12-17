// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18672-226415
// source=packages/mobile-ui/src/components/input/input.tsx
// component=Input
import figma from 'figma';

const layer = figma.selectedInstance;
const placeholder = layer.getString('Placeholder:');
const state = layer.getEnum('State', { disabled: 'disabled', error: 'error' });
const left = layer.getBoolean('Addon 1') || layer.getBoolean('Addon 2');
const right = layer.getBoolean('Addon 3') || layer.getBoolean('Addon 4');
const props = [
  'accessibilityLabel="Say what to enter"',
  `placeholder="${placeholder}"`,
  left && 'leftAddon={<Icon as={Circle} className="size-4" />}',
  right && 'rightAddon={<Icon as={Circle} className="size-4" />}',
  state,
].filter(Boolean);

export default {
  id: 'input',
  example: figma.code`<Input
  ${props.join('\n  ')}
/>`,
  imports:
    left || right
      ? ["import { Icon, Input } from '@vacuumlabs/mobile-ui';", "import { Circle } from 'lucide-react-native';"]
      : ["import { Input } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
