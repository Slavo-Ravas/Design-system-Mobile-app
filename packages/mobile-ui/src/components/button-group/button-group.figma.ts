// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18672-224279
// source=packages/mobile-ui/src/components/button-group/button-group.tsx
// component=ButtonGroup
import figma from 'figma';

const layer = figma.selectedInstance;
const variant = layer.getEnum('Variant', { outline: 'outline', default: 'default', secondary: 'secondary' });
const props = [
  variant !== 'outline' && `variant="${variant}"`,
  layer.getEnum('Orientation', { vertical: 'orientation="vertical"' }),
  'buttons={[\n    { buttonText: "Reply", onPress: reply },\n    { icon: Plus, accessibilityLabel: "More", onPress: more },\n  ]}',
].filter(Boolean);

export default {
  id: 'button-group',
  example: figma.code`<ButtonGroup
  ${props.join('\n  ')}
/>`,
  imports: ["import { ButtonGroup } from '@vacuumlabs/mobile-ui';", "import { Plus } from 'lucide-react-native';"],
  metadata: { nestable: true },
};
