import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { cancelAnimation, Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

import { cn } from '../../lib/cn';

/** One gray shape. Give it the size of what will appear: `className="h-4 w-32"`. */
export function SkeletonBlock({ className }: { className?: string }) {
  const reducedMotion = useReducedMotion();
  const opacity = useSharedValue(1);
  useEffect(() => {
    opacity.set(1);
    if (!reducedMotion) opacity.set(withRepeat(withTiming(0.5, { duration: 1000, easing: Easing.inOut(Easing.quad) }), -1, true));
    return () => cancelAnimation(opacity);
  }, [opacity, reducedMotion]);
  const style = useAnimatedStyle(() => ({ opacity: opacity.get() }));
  return <Animated.View aria-hidden style={style} className={cn('rounded-md bg-accent', className)} />;
}

export type SkeletonProps = {
  /** `default` is a picture with two lines, `card` two lines over a large picture, `text` two lines. */
  variant?: 'default' | 'card' | 'text';
  /** Read by screen readers. Translate it. */
  accessibilityLabel?: string;
  className?: string;
};

export function Skeleton({ variant = 'default', accessibilityLabel = 'Loading', className }: SkeletonProps) {
  return (
    <View
      accessible
      role="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ busy: true }}
      className={cn(variant === 'default' && 'flex-row items-center gap-4', variant === 'card' && 'gap-6', className)}
    >
      {variant === 'default' && <SkeletonBlock className="size-10 rounded-full" />}
      <View className={cn('gap-2', variant === 'default' && 'flex-1')}>
        <SkeletonBlock className="h-4 w-full" />
        <SkeletonBlock className={cn('h-4', variant === 'card' ? 'w-full' : variant === 'text' ? 'w-3/4' : 'w-2/3')} />
      </View>
      {variant === 'card' && <SkeletonBlock className="aspect-square w-full" />}
    </View>
  );
}
