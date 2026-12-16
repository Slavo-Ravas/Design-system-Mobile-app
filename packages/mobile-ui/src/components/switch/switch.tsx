import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { type ChoiceProps, ChoiceRow } from '../../lib/choice-row';
import { cn } from '../../lib/cn';

export type SwitchProps = ChoiceProps & {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
};

// Track 40, thumb 20 and 2 points of space on each side.
const TRAVEL = 16;

export function Switch({ checked, onCheckedChange, ...props }: SwitchProps) {
  const offset = useSharedValue(checked ? TRAVEL : 0);
  useEffect(() => {
    // With reduced motion Reanimated jumps straight to the end.
    offset.set(withTiming(checked ? TRAVEL : 0, { duration: 150 }));
  }, [checked, offset]);
  const thumb = useAnimatedStyle(() => ({ transform: [{ translateX: offset.get() }] }));
  return (
    <ChoiceRow
      {...props}
      role="switch"
      checked={checked}
      onPress={() => onCheckedChange(!checked)}
      control={
        <Animated.View style={thumb}>
          <View className="size-5 rounded-full bg-background shadow-lg" />
        </Animated.View>
      }
      controlClassName={cn('h-6 w-10 items-start justify-center rounded-full px-0.5', checked ? 'bg-primary' : 'bg-switch-track')}
      rowClassName="gap-3"
      boxClassName="rounded-lg bg-background"
      textClassName="gap-0.25 pt-0.5"
    />
  );
}
