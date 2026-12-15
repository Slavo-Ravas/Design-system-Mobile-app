import { LoaderCircle } from 'lucide-react-native';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { Icon } from '../icon/icon';

const SIZES = { 3: 'size-3', 4: 'size-4', 5: 'size-5', 6: 'size-6', 8: 'size-8' } as const;

export type SpinnerProps = {
  /** Figma size step. 4 is 16 points, 8 is 32 points. */
  size?: keyof typeof SIZES;
  /** Read by screen readers. Leave out when the control around it already says it is busy. */
  accessibilityLabel?: string;
  className?: string;
};

export function Spinner({ size = 6, accessibilityLabel, className }: SpinnerProps) {
  const reducedMotion = useReducedMotion();
  const progress = useSharedValue(0);

  useEffect(() => {
    // With reduced motion the icon fades gently instead of turning.
    progress.set(0);
    progress.set(
      withRepeat(
        withTiming(1, {
          duration: reducedMotion ? 1200 : 900,
          easing: reducedMotion ? Easing.inOut(Easing.quad) : Easing.linear,
          reduceMotion: ReduceMotion.Never,
        }),
        -1,
        reducedMotion,
        undefined,
        ReduceMotion.Never,
      ),
    );
    return () => cancelAnimation(progress);
  }, [progress, reducedMotion]);

  const style = useAnimatedStyle(() =>
    reducedMotion
      ? { opacity: 1 - progress.get() * 0.5 }
      : { transform: [{ rotate: `${progress.get() * 360}deg` }] },
  );

  return (
    <View
      accessible={Boolean(accessibilityLabel)}
      role={accessibilityLabel ? 'progressbar' : undefined}
      accessibilityLabel={accessibilityLabel}
    >
      <Animated.View style={style}>
        <Icon as={LoaderCircle} className={`${className ?? ''} ${SIZES[size]}`} />
      </Animated.View>
    </View>
  );
}
