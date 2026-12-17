// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=26-319
// source=packages/mobile-ui/src/components/text/text.tsx
// component=Text
import figma from 'figma';

const layer = figma.selectedInstance;

export default {
  id: 'text-large',
  example: figma.code`<Text variant="large">${layer.getString('Text')}</Text>`,
  imports: ["import { Text } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
