import { View } from 'react-native';

import { cn } from '../../lib/cn';

export type DividerProps = { orientation?: 'horizontal' | 'vertical'; className?: string };

/** Decorative, so screen readers skip it. */
export function Divider({ orientation = 'horizontal', className }: DividerProps) {
  return <View aria-hidden className={cn('self-stretch bg-border', orientation === 'horizontal' ? 'h-px' : 'w-px', className)} />;
}
