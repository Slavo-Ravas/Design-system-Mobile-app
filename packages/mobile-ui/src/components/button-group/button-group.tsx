import type { LucideIcon } from 'lucide-react-native';
import { Fragment } from 'react';
import { Pressable, View } from 'react-native';

import { cn } from '../../lib/cn';
import { useFocus } from '../../lib/use-focus';
import { Icon } from '../icon/icon';
import { Input, type InputProps } from '../input/input';
import { Text, TextClassContext } from '../text/text';

export type GroupButton = { onPress: () => void; disabled?: boolean } & (
  | { buttonText: string; icon?: LucideIcon; accessibilityLabel?: string }
  | { buttonText?: undefined; icon: LucideIcon; accessibilityLabel: string }
);
type Variant = 'outline' | 'default' | 'secondary';

export type ButtonGroupProps = {
  buttons: GroupButton[];
  variant?: Variant;
  orientation?: 'horizontal' | 'vertical';
  className?: string;
};

const LOOK = {
  outline: { box: 'border border-input bg-field shadow-xs', text: 'text-foreground', line: '' },
  default: { box: 'bg-primary', text: 'text-primary-foreground', line: 'bg-primary/80' },
  secondary: { box: 'bg-secondary', text: 'text-secondary-foreground', line: 'bg-input' },
} as const;

/** Two to four short, related actions joined together. */
export function ButtonGroup({ buttons, variant = 'outline', orientation = 'horizontal', className }: ButtonGroupProps) {
  const row = orientation === 'horizontal';
  return (
    <View className={cn('self-start', row && 'flex-row', className)}>
      {buttons.map((button, index) => {
        const first = index === 0;
        const last = index === buttons.length - 1;
        return (
          <Fragment key={index}>
            {variant !== 'outline' && !first && <View className={cn(LOOK[variant].line, row ? 'w-px' : 'h-px')} />}
            <Segment
              {...button}
              variant={variant}
              className={cn(
                first && (row ? 'rounded-l-md' : 'rounded-t-md'),
                last && (row ? 'rounded-r-md' : 'rounded-b-md'),
                !first && (row ? (variant === 'outline' ? 'border-l-0 pl-4' : 'border-l-0') : 'border-t-0'),
              )}
            />
          </Fragment>
        );
      })}
    </View>
  );
}

function Segment({ buttonText, icon, onPress, disabled = false, accessibilityLabel, variant, className }: GroupButton & { variant: Variant; className?: string }) {
  const [focused, focusProps] = useFocus({});
  return (
    <TextClassContext.Provider value={cn('font-sans-medium text-sm', LOOK[variant].text)}>
      <Pressable
        {...focusProps}
        role="button"
        accessibilityLabel={accessibilityLabel ?? buttonText}
        accessibilityState={{ disabled }}
        disabled={disabled}
        needsOffscreenAlphaCompositing
        onPress={onPress}
        className={cn(
          'min-h-control min-w-control shrink flex-row items-center justify-center gap-2 py-1.75 active:opacity-60',
          buttonText && (variant === 'outline' ? 'px-3.75' : 'px-4'),
          LOOK[variant].box,
          disabled && 'opacity-50',
          focused && 'z-10 ring-3 ring-focus-ring',
          className,
        )}
      >
        {icon && <Icon as={icon} className="size-4" />}
        {buttonText && <Text className="shrink text-center">{buttonText}</Text>}
      </Pressable>
    </TextClassContext.Provider>
  );
}

export type InputButtonGroupProps = Omit<InputProps, 'className'> & { startButton?: GroupButton; endButton?: GroupButton; className?: string };

/** An Input with a button joined to its start, end or both. */
export function InputButtonGroup({ startButton, endButton, className, ...input }: InputButtonGroupProps) {
  return (
    <View className={cn('flex-row', className)}>
      {startButton && <Segment {...startButton} variant="outline" className="rounded-l-md border-r-0 pr-4" />}
      <Input {...input} className={cn('flex-1', startButton && 'rounded-l-none', endButton && 'rounded-r-none')} />
      {endButton && <Segment {...endButton} variant="outline" className="rounded-r-md border-l-0 pl-4" />}
    </View>
  );
}
