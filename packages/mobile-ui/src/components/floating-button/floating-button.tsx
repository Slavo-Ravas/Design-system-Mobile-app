import type { LucideIcon } from 'lucide-react-native';
import { Pressable } from 'react-native';

import { cn } from '../../lib/cn';
import { useFocus } from '../../lib/use-focus';
import { Icon } from '../icon/icon';
import { Text, TextClassContext } from '../text/text';

export type FloatingButtonProps = { onPress: () => void; disabled?: boolean; className?: string } & (
  | { buttonText: string; leftIcon?: LucideIcon; rightIcon?: LucideIcon; accessibilityLabel?: string }
  | { buttonText?: undefined; leftIcon: LucideIcon; rightIcon?: undefined; accessibilityLabel: string }
);

/** Floats over the content. Place it with `className="absolute bottom-4 right-4"`. */
export function FloatingButton({ buttonText, leftIcon, rightIcon, accessibilityLabel, onPress, disabled = false, className }: FloatingButtonProps) {
  const [focused, focusProps] = useFocus({});
  const icon = cn(buttonText ? 'size-4' : 'size-6');
  return (
    <TextClassContext.Provider value="font-sans-medium text-sm text-primary-foreground">
      <Pressable
        {...focusProps}
        role="button"
        accessibilityLabel={accessibilityLabel ?? buttonText}
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPress={onPress}
        className={cn(
          'flex-row items-center justify-center gap-2 self-start rounded-full bg-primary',
          buttonText ? 'min-h-control px-4 py-2' : 'size-14',
          // Content shows through a faded button, so Figma fades only the color and drops the shadow.
          disabled ? 'bg-primary/50' : 'shadow-lg active:bg-primary/70',
          focused && 'ring-3 ring-focus-ring',
          className,
        )}
      >
        {leftIcon && <Icon as={leftIcon} className={icon} />}
        {buttonText && <Text className="shrink">{buttonText}</Text>}
        {rightIcon && <Icon as={rightIcon} className={icon} />}
      </Pressable>
    </TextClassContext.Provider>
  );
}
