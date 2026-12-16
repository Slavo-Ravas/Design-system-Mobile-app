import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { cn } from '../../lib/cn';

export type ProgressProps = {
  /** How much is done, from 0 to 100. */
  percent: number;
  /** What is being done, for example "Uploading photos". */
  accessibilityLabel: string;
  className?: string;
};

export function Progress({ percent, accessibilityLabel, className }: ProgressProps) {
  const now = Math.min(100, Math.max(0, percent));
  const width = useSharedValue(now);
  useEffect(() => {
    width.set(withTiming(now, { duration: 250 }));
  }, [now, width]);
  const style = useAnimatedStyle(() => ({ width: `${width.get()}%` }));
  return (
    <View
      accessible
      role="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(now) }}
      className={cn('h-2 w-full overflow-hidden rounded-full bg-primary/20', className)}
    >
      <Animated.View style={style} className="h-full bg-primary" />
    </View>
  );
}
