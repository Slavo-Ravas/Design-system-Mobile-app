import type { ReactNode } from 'react';
import { View } from 'react-native';

import { cn } from '../../lib/cn';

export type SwitchGroupProps = {
  /** What the options have in common. Read by screen readers. */
  accessibilityLabel: string;
  children: ReactNode;
  className?: string;
};

/** Keeps the right space between Switches that belong together. */
export function SwitchGroup({ accessibilityLabel, children, className }: SwitchGroupProps) {
  return (
    <View role="group" aria-label={accessibilityLabel} className={cn('gap-4', className)}>
      {children}
    </View>
  );
}
