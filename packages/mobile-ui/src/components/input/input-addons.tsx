import { Check, type LucideIcon } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { cn } from '../../lib/cn';
import { useFocus } from '../../lib/use-focus';
import { Icon } from '../icon/icon';
import { Text, TextClassContext } from '../text/text';

export type InputAddonButtonProps = {
  onPress: () => void;
  variant?: 'secondary' | 'outline' | 'ghost';
  disabled?: boolean;
} & (
  | { buttonText: string; leftIcon?: LucideIcon; accessibilityLabel?: string }
  | { buttonText?: undefined; leftIcon: LucideIcon; accessibilityLabel: string }
);

/** A tiny button for the addons of Input and Textarea. */
export function InputAddonButton({ buttonText, leftIcon, accessibilityLabel, variant = 'secondary', disabled = false, onPress }: InputAddonButtonProps) {
  const [focused, focusProps] = useFocus({});
  return (
    <TextClassContext.Provider value={cn('font-sans-medium text-xs', variant === 'secondary' ? 'text-secondary-foreground' : 'text-foreground')}>
      <Pressable
        {...focusProps}
        role="button"
        accessibilityLabel={accessibilityLabel ?? buttonText}
        accessibilityState={{ disabled }}
        disabled={disabled}
        hitSlop={12}
        needsOffscreenAlphaCompositing
        onPress={onPress}
        className={cn(
          'min-h-6 min-w-6 flex-row items-center justify-center gap-2 rounded-sm active:opacity-60',
          buttonText && 'px-2 py-1',
          variant === 'secondary' && 'bg-secondary',
          variant === 'outline' && 'border border-input bg-field shadow-xs',
          variant === 'outline' && buttonText && 'px-1.75 py-0.75',
          disabled && 'opacity-50',
          focused && 'ring-3 ring-focus-ring',
        )}
      >
        {leftIcon && <Icon as={leftIcon} className="size-4" />}
        {buttonText && <Text>{buttonText}</Text>}
      </Pressable>
    </TextClassContext.Provider>
  );
}

/** Green mark for a checked value, such as a free user name. Say the same in the Field's description. */
export function InputCheck() {
  return (
    <View aria-hidden className="size-4 items-center justify-center rounded-full bg-success">
      <Icon as={Check} className="size-3 text-success-foreground" />
    </View>
  );
}
