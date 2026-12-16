// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18707-214048
// source=packages/mobile-ui/src/components/toggle/toggle-group.tsx
// component=ToggleGroup
import figma from 'figma';

const layer = figma.selectedInstance;
const width = layer.getEnum('Width', { Fill: ' width="fill"' }) ?? '';

export default {
  id: 'toggle-group',
  example: figma.code`<ToggleGroup
  accessibilityLabel="Text alignment"${width}
  value={align}
  onValueChange={setAlign}
  options={[
    { value: "left", icon: AlignLeft, accessibilityLabel: "Left" },
    { value: "right", icon: AlignRight, accessibilityLabel: "Right" },
  ]}
/>`,
  imports: ["import { ToggleGroup } from '@vacuumlabs/mobile-ui';", "import { AlignLeft, AlignRight } from 'lucide-react-native';"],
  metadata: { nestable: true },
};
