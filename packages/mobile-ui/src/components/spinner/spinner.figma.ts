// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18665-25956
// source=packages/mobile-ui/src/components/spinner/spinner.tsx
// component=Spinner
import figma from 'figma';

const size = figma.selectedInstance.getEnum('Size', { 8: '8', 6: '6', 5: '5', 4: '4', 3: '3' });

export default {
  id: 'spinner',
  example: figma.code`<Spinner size={${size}} accessibilityLabel="Loading" />`,
  imports: ["import { Spinner } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
