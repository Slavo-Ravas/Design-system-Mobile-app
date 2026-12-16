// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18672-2962
// source=packages/mobile-ui/src/components/empty/empty.tsx
// component=Empty
import figma from 'figma';

const layer = figma.selectedInstance;
const props = [
  layer.getBoolean('Show Media') && 'icon={FolderOpen}',
  layer.getBoolean('Show Title') && `title="${layer.getString('Title Text')}"`,
  layer.getBoolean('Show Description') && `description="${layer.getString('Description Text')}"`,
].filter(Boolean);

export default {
  id: 'empty',
  example: figma.code`<Empty ${props.join(' ')}>
  <Button buttonText="Create project" onPress={create} />
</Empty>`,
  imports: ["import { Button, Empty } from '@vacuumlabs/mobile-ui';", "import { FolderOpen } from 'lucide-react-native';"],
  metadata: { nestable: true },
};
