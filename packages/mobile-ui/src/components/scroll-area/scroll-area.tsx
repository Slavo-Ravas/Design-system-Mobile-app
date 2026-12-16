import { type ComponentRef, type ReactNode, useEffect, useRef } from 'react';
import { ScrollView } from 'react-native';

import { cn } from '../../lib/cn';

export type ScrollAreaProps = {
  orientation?: 'vertical' | 'horizontal';
  children: ReactNode;
  /** Size of the window, for example `h-72`. */
  className?: string;
  /** Space around the content. */
  contentClassName?: string;
};

/** A bordered window with its own scrolling. The system draws the scroll bar. */
export function ScrollArea({ orientation = 'vertical', children, className, contentClassName }: ScrollAreaProps) {
  const ref = useRef<ComponentRef<typeof ScrollView>>(null);
  useEffect(() => {
    // iOS hides the bar, so it is shown for a moment to say there is more.
    const timer = setTimeout(() => ref.current?.flashScrollIndicators(), 500);
    return () => clearTimeout(timer);
  }, []);
  return (
    <ScrollView
      ref={ref}
      horizontal={orientation === 'horizontal'}
      nestedScrollEnabled
      persistentScrollbar
      className={cn('grow-0 rounded-md border border-border bg-background', className)}
      contentContainerClassName={cn('p-4', contentClassName)}
    >
      {children}
    </ScrollView>
  );
}
