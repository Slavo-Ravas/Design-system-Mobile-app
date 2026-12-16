// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=43-11329
// source=packages/mobile-ui/src/icon-sets/payment.tsx
// component=PaymentIcon
import figma from 'figma';

const layer = figma.selectedInstance;
const figmaName = String(layer.getPropertyValue('Name'));
/** Spelling mistakes in Figma, corrected in the code. */
const corrected: Record<string, string> = { Etherium: 'Ethereum', Lightcoin: 'Litecoin' };
const name = corrected[figmaName] ?? figmaName;

export default {
  id: 'payment',
  example: figma.code`<PaymentIcon name="${name}" />`,
  imports: ["import { PaymentIcon } from '@vacuumlabs/mobile-ui/payment-icons';"],
  metadata: { nestable: true },
};
