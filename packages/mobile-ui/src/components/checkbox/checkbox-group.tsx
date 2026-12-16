import type { ReactNode } from 'react';
import { View } from 'react-native';

import { cn } from '../../lib/cn';

export type CheckboxGroupProps = {
  /** What the options have in common. Read by screen readers. */
  accessibilityLabel: string;
  children: ReactNode;
  className?: string;
};

/** Keeps the right space between Checkboxes that belong together. */
export function CheckboxGroup({ accessibilityLabel, children, className }: CheckboxGroupProps) {
  return (
    <View role="group" aria-label={accessibilityLabel} className={cn('gap-3', className)}>
      {children}
    </View>
  );
}
