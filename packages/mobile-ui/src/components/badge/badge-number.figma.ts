// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=17100-10130
// source=packages/mobile-ui/src/components/badge/badge-number.tsx
// component=BadgeNumber
import figma from 'figma';

const layer = figma.selectedInstance;
const variant = layer.getEnum('Variant', {
  Default: 'default',
  Secondary: 'secondary',
  Outline: 'outline',
  Verified: 'verified',
  'Green (Success)': 'success',
  'Orange (Pending)': 'pending',
  'Red (Error)': 'error',
  'Blue (Info)': 'info',
});
const props = [variant !== 'verified' && `badgeText={${layer.getString('Badge Text')}}`, variant !== 'default' && `variant="${variant}"`].filter(Boolean);

export default {
  id: 'badge-number',
  example: figma.code`<BadgeNumber ${props.join(' ')} />`,
  imports: ["import { BadgeNumber } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
