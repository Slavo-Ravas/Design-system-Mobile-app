// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=43-27724
// source=packages/mobile-ui/src/icon-sets/store.tsx
// component=StoreBadge
import figma from 'figma';

const layer = figma.selectedInstance;
// Figma values are lowercase, the code uses the store names.
const store = layer.getEnum('Store', {
  'amazon-appstore': 'Amazon Appstore',
  'app-store': 'App Store',
  appgallery: 'AppGallery',
  chromebook: 'Chromebook',
  'f-droid': 'F-Droid',
  'galaxy-store': 'Galaxy Store',
  'google-play': 'Google Play',
  microsoft: 'Microsoft',
  'one-store': 'One Store',
});
const variant = layer.getEnum('Style', { outline: ' variant="outline"' }) ?? '';

export default {
  id: 'store',
  example: figma.code`<StoreBadge store="${String(store)}"${variant} onPress={openStore} />`,
  imports: ["import { StoreBadge } from '@vacuumlabs/mobile-ui/store-badges';"],
  metadata: { nestable: true },
};
