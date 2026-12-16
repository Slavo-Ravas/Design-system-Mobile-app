// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=43-27699
// source=packages/mobile-ui/src/icon-sets/crypto.tsx
// component=CryptoIcon
import figma from 'figma';

const layer = figma.selectedInstance;
const name = layer.getPropertyValue('Symbol');

export default {
  id: 'crypto',
  example: figma.code`<CryptoIcon name="${String(name)}" />`,
  imports: ["import { CryptoIcon } from '@vacuumlabs/mobile-ui/crypto-icons';"],
  metadata: { nestable: true },
};
