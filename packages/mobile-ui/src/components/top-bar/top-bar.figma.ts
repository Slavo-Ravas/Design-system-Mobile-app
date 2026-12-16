// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=20939-43855
// source=packages/mobile-ui/src/components/top-bar/top-bar.tsx
// component=TopBar
import figma from 'figma';

const layer = figma.selectedInstance;
const actions = layer.getBoolean('Right Actions');
const props = [
  layer.getBoolean('Title') && `title="${layer.getString('Title:')}"`,
  layer.getBoolean('Supported Text') && `supportedText="${layer.getString('Supported Text:')}"`,
  layer.getEnum('Variant', { Default: layer.getBoolean('Left Icon') && 'onBackPress={goBack}', Custom: 'left={<Avatar />}' }),
  actions && layer.getBoolean('Action link') && `actionText="${layer.getString('Action link:')}"\n  onActionPress={() => {}}`,
  actions &&
    layer.getBoolean('Action buttons') &&
    'actionButtons={[{ icon: Trash2, accessibilityLabel: "Describe the action", onPress: () => {} }]}',
].filter(Boolean);
const hasIcons = actions && layer.getBoolean('Action buttons');

export default {
  id: 'top-bar',
  example: figma.code`<TopBar
  ${props.join('\n  ')}
/>`,
  imports: [
    "import { TopBar } from '@vacuumlabs/mobile-ui';",
    ...(hasIcons ? ["import { Trash2 } from 'lucide-react-native';"] : []),
  ],
  metadata: { nestable: true },
};
