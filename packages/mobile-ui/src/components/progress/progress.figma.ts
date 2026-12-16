// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=296-4740
// source=packages/mobile-ui/src/components/progress/progress.tsx
// component=Progress
import figma from 'figma';

const layer = figma.selectedInstance;
const percent = String(layer.getPropertyValue('Percent')).replace('%', '');

export default {
  id: 'progress',
  example: figma.code`<Progress percent={${percent}} accessibilityLabel="Uploading" />`,
  imports: ["import { Progress } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
