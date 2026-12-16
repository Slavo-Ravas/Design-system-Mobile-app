import { SvgXml } from 'react-native-svg';
import { useResolveClassNames } from 'uniwind';

import { cn } from '../lib/cn';

type Shared = {
  /** Height in points. The width follows the picture. */
  size?: number;
  /** Read by screen readers. Leave out when the name is written next to the icon. */
  accessibilityLabel?: string;
};

/** Draws one picture of a set. `className` colors only single-color pictures, for example `text-primary`. */
export function SetIcon({ xml, size = 24, accessibilityLabel, className }: Shared & { xml: string; className?: string }) {
  const { color } = useResolveClassNames(cn('text-foreground', className));
  const [, , width, height] = (/viewBox="([^"]+)"/.exec(xml)?.[1] ?? '0 0 1 1').split(' ').map(Number);
  return (
    <SvgXml
      xml={xml}
      width={(size * (width ?? 1)) / (height ?? 1)}
      height={size}
      color={color}
      accessible={Boolean(accessibilityLabel)}
      accessibilityRole={accessibilityLabel ? 'image' : undefined}
      accessibilityLabel={accessibilityLabel}
      accessibilityElementsHidden={!accessibilityLabel}
      importantForAccessibility={accessibilityLabel ? 'yes' : 'no-hide-descendants'}
    />
  );
}

export type SetIconProps<Name> = Shared & { name: Name };
