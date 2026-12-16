// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=43-27724
// source=packages/mobile-ui/src/icon-sets/store.tsx
// component=StoreBadge
import figma from 'figma';

const layer = figma.selectedInstance;
const store = layer.getPropertyValue('Store');
const variant = layer.getEnum('Style', { Outline: ' variant="outline"' }) ?? '';

export default {
  id: 'store',
  example: figma.code`<StoreBadge store="${String(store)}"${variant} onPress={openStore} />`,
  imports: ["import { StoreBadge } from '@vacuumlabs/mobile-ui/store-badges';"],
  metadata: { nestable: true },
};
