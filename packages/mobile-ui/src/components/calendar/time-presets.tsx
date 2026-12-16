import { Pressable, View } from 'react-native';

import { cn } from '../../lib/cn';
import { Text } from '../text/text';

export type TimePresetsProps = {
  /** Times to choose from, for example `9:00`. */
  times: string[];
  /** Times that are taken. */
  unavailable?: string[];
  value?: string;
  onValueChange: (value: string) => void;
  accessibilityLabel: string;
  className?: string;
};

/** Offered times, shown under a Calendar when booking. */
export function TimePresets({ times, unavailable = [], value, onValueChange, accessibilityLabel, className }: TimePresetsProps) {
  return (
    <View role="radiogroup" aria-label={accessibilityLabel} className={cn('flex-row flex-wrap gap-2', className)}>
      {times.map((time) => {
        const checked = time === value;
        const disabled = unavailable.includes(time);
        return (
          <Pressable
            key={time}
            role="radio"
            accessibilityLabel={time}
            accessibilityState={{ checked, disabled }}
            disabled={disabled}
            needsOffscreenAlphaCompositing
            onPress={() => onValueChange(time)}
            className={cn(
              'min-h-control min-w-24 grow basis-1/4 items-center justify-center rounded-md border border-input bg-field px-3.75 active:opacity-60',
              checked && 'border-primary bg-primary',
              disabled && 'opacity-50',
            )}
          >
            <Text variant="small" className={checked ? 'text-primary-foreground' : undefined}>
              {time}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
