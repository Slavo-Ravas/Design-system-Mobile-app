// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18707-209306
// source=packages/mobile-ui/src/components/button-group/button-group.tsx
// component=InputButtonGroup
import figma from 'figma';

const layer = figma.selectedInstance;
const place = layer.getPropertyValue('ButtonGroup Placement');
const props = [
  'accessibilityLabel="Website"',
  place !== 'End' && 'startButton={{ buttonText: "https://", onPress: () => {} }}',
  place !== 'Start' && 'endButton={{ icon: Plus, accessibilityLabel: "Add", onPress: () => {} }}',
].filter(Boolean);

export default {
  id: 'input-button-group',
  example: figma.code`<InputButtonGroup
  ${props.join('\n  ')}
/>`,
  imports: ["import { InputButtonGroup } from '@vacuumlabs/mobile-ui';", "import { Plus } from 'lucide-react-native';"],
  metadata: { nestable: true },
};
