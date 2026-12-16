// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=43-2903
// source=packages/mobile-ui/src/icon-sets/flag.tsx
// component=Flag
import figma from 'figma';

const layer = figma.selectedInstance;
const figmaName = String(layer.getPropertyValue('Name'));
/** Spelling mistakes in Figma, corrected in the code. */
const corrected: Record<string, string> = { andorra: 'Andorra', 'Uzbekista N': 'Uzbekistan', 'Sao Tome and Prince': 'Sao Tome and Principe' };
const name = corrected[figmaName] ?? figmaName;

export default {
  id: 'flag',
  example: figma.code`<Flag name="${name}" />`,
  imports: ["import { Flag } from '@vacuumlabs/mobile-ui/flags';"],
  metadata: { nestable: true },
};
