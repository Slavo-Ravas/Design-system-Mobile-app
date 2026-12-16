import type { LucideIcon } from 'lucide-react-native';
import { Pressable } from 'react-native';

import { cn } from '../../lib/cn';
import { useFocus } from '../../lib/use-focus';
import { Icon } from '../icon/icon';
import { Text } from '../text/text';

const SIZES = { sm: 'min-h-8 px-1.5', default: 'min-h-9 px-2', lg: 'min-h-10 px-2.5' } as const;
// One point less on each side, because in Figma the border is inside the size.
const OUTLINE = { sm: 'px-1.25', default: 'px-1.75', lg: 'px-2.25' } as const;
const HIT_SLOP = { sm: 8, default: 6, lg: 4 } as const;

type Named = { toggleText: string; accessibilityLabel?: string } | { toggleText?: undefined; accessibilityLabel: string };

export type ToggleProps = Named & {
  icon?: LucideIcon;
  /** Whether it is on. Figma calls this State=Pressed. */
  pressed: boolean;
  onPressedChange: (pressed: boolean) => void;
  variant?: 'default' | 'outline';
  size?: keyof typeof SIZES;
  disabled?: boolean;
  className?: string;
};

export function Toggle({
  toggleText,
  icon,
  pressed,
  onPressedChange,
  variant = 'default',
  size = 'default',
  disabled = false,
  accessibilityLabel,
  className,
}: ToggleProps) {
  const [focused, focusProps] = useFocus({});
  return (
    <Pressable
      {...focusProps}
      role="button"
      accessibilityLabel={accessibilityLabel ?? toggleText}
      accessibilityState={{ selected: pressed, disabled }}
      disabled={disabled}
      hitSlop={HIT_SLOP[size]}
      needsOffscreenAlphaCompositing
      onPress={() => onPressedChange(!pressed)}
      className={cn(
        'flex-row items-center justify-center gap-2 self-start rounded-md py-1 active:opacity-60',
        SIZES[size],
        variant === 'outline' && cn('border border-input bg-background shadow-xs', OUTLINE[size]),
        pressed && 'bg-accent',
        disabled && 'opacity-50',
        focused && 'ring-3 ring-focus-ring',
        className,
      )}
    >
      {icon && <Icon as={icon} className="size-4" />}
      {toggleText && (
        <Text variant="small" className="shrink">
          {toggleText}
        </Text>
      )}
    </Pressable>
  );
}
