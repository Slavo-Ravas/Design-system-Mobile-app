// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=43-397
// source=packages/mobile-ui/src/icon-sets/brand.tsx
// component=BrandIcon
import figma from 'figma';

const layer = figma.selectedInstance;
const figmaName = String(layer.getPropertyValue('Name'));
/** Spelling mistakes in Figma, corrected in the code. */
const corrected: Record<string, string> = { DevianArt: 'DeviantArt', 'Youtube Music': 'YouTube Music', 'Google Podcast': 'Google Podcasts' };
const name = corrected[figmaName] ?? figmaName;
const colors = layer.getEnum('Colors', { neutral: ' colors="neutral"' }) ?? '';

export default {
  id: 'brand',
  example: figma.code`<BrandIcon name="${name}"${colors} />`,
  imports: ["import { BrandIcon } from '@vacuumlabs/mobile-ui/brand-icons';"],
  metadata: { nestable: true },
};
