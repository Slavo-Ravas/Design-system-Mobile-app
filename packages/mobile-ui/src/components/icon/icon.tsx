import type { LucideIcon, LucideProps } from 'lucide-react-native';
import { useContext } from 'react';
import { withUniwind } from 'uniwind';

import { cn } from '../../lib/cn';
import { TextClassContext } from '../text/text';

export type IconProps = Omit<LucideProps, 'ref' | 'size' | 'color'> & {
  /** The Lucide icon to draw, for example `as={Check}`. */
  as: LucideIcon;
  /** Set size and color with classes: `size-4 text-primary`. */
  className?: string;
};

const StyledIcon = withUniwind(
  ({ as: Component, ...props }: LucideProps & { as: LucideIcon }) => <Component {...props} />,
  {
    size: { fromClassName: 'className', styleProperty: 'width' },
    color: { fromClassName: 'className', styleProperty: 'color' },
  },
);

/** Decorative by default: screen readers skip it. The control around it carries the name. */
export function Icon({ as, className, ...props }: IconProps) {
  const inherited = useContext(TextClassContext);
  return (
    <StyledIcon
      as={as}
      aria-hidden
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      className={cn('size-6 text-foreground', inherited, className)}
      {...props}
    />
  );
}
