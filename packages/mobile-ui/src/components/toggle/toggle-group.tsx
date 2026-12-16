import type { LucideIcon } from 'lucide-react-native';
import { View } from 'react-native';

import { cn } from '../../lib/cn';
import { Toggle } from './toggle';

type Option = { value: string; icon?: LucideIcon; disabled?: boolean } & (
  | { toggleText: string; accessibilityLabel?: string }
  | { toggleText?: undefined; accessibilityLabel: string }
);

type Single = { multiple?: false; value?: string; onValueChange: (value: string) => void };
type Multiple = { multiple: true; value: string[]; onValueChange: (value: string[]) => void };

export type ToggleGroupProps = (Single | Multiple) & {
  options: Option[];
  /** `fill` shares the whole width, `hug` is as wide as its content. */
  width?: 'hug' | 'fill';
  /** What the options change. Read by screen readers. */
  accessibilityLabel: string;
  className?: string;
};

/** With `multiple` any number can be on, otherwise exactly one. */
export function ToggleGroup({ options, width = 'hug', accessibilityLabel, className, ...props }: ToggleGroupProps) {
  const isOn = (value: string) => (props.multiple ? props.value.includes(value) : props.value === value);
  const change = (value: string) => {
    if (!props.multiple) props.onValueChange(value);
    else props.onValueChange(isOn(value) ? props.value.filter((v) => v !== value) : [...props.value, value]);
  };
  return (
    <View aria-label={accessibilityLabel} role="group" className={cn('flex-row', width === 'hug' && 'self-start', className)}>
      {options.map(({ value, ...option }, index) => (
        <Toggle
          key={value}
          {...option}
          variant="outline"
          pressed={isOn(value)}
          onPressedChange={() => change(value)}
          className={cn(
            'rounded-none',
            width === 'fill' && 'flex-1',
            index === 0 ? 'rounded-l-md' : 'border-l-0 pl-2',
            index === options.length - 1 && 'rounded-r-md',
          )}
        />
      ))}
    </View>
  );
}
