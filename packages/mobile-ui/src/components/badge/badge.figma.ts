// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=26-169
// source=packages/mobile-ui/src/components/badge/badge.tsx
// component=Badge
import figma from 'figma';

const layer = figma.selectedInstance;
const iconName = (property: string) => {
  const icon = layer.getInstanceSwap(property);
  return icon && icon.type === 'INSTANCE' ? icon.name.replace(/^Icon \/ ?/, '') : undefined;
};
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
const left = variant !== 'verified' && layer.getBoolean('Show Left Icon') ? iconName('Left Icon') : undefined;
const right = layer.getBoolean('Show Right Icon') ? iconName('Right Icon') : undefined;
const icons = [...new Set([left, right].filter(Boolean))].sort();
const props = [
  `label="${layer.getString('Label:')}"`,
  variant !== 'default' && `variant="${variant}"`,
  left && `leftIcon={${left}}`,
  right && `rightIcon={${right}}`,
].filter(Boolean);

export default {
  id: 'badge',
  example: figma.code`<Badge ${props.join(' ')} />`,
  imports: [
    "import { Badge } from '@vacuumlabs/mobile-ui';",
    ...(icons.length ? [`import { ${icons.join(', ')} } from 'lucide-react-native';`] : []),
  ],
  metadata: { nestable: true },
};
