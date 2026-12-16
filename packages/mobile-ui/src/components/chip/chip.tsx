import type { LucideIcon } from 'lucide-react-native';
import { Pressable } from 'react-native';

import { cn } from '../../lib/cn';
import { useFocus } from '../../lib/use-focus';
import { Icon } from '../icon/icon';
import { Text, TextClassContext } from '../text/text';

type Named = { label: string; accessibilityLabel?: string } | { label?: undefined; accessibilityLabel: string };

export type ChipProps = Named & {
  icon?: LucideIcon;
  /** `primary` fills with the main color when selected, `secondary` with gray. */
  variant?: 'primary' | 'secondary';
  selected: boolean;
  onSelectedChange: (selected: boolean) => void;
  disabled?: boolean;
  className?: string;
};

export function Chip({ label, icon, variant = 'primary', selected, onSelectedChange, disabled = false, accessibilityLabel, className }: ChipProps) {
  const [focused, focusProps] = useFocus({});
  const strong = variant === 'primary' && selected;
  return (
    <TextClassContext.Provider value={cn('font-sans-medium text-sm', strong ? 'text-primary-foreground' : 'text-foreground')}>
      <Pressable
        {...focusProps}
        role="button"
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityState={{ selected, disabled }}
        disabled={disabled}
        hitSlop={8}
        needsOffscreenAlphaCompositing
        onPress={() => onSelectedChange(!selected)}
        className={cn(
          'min-h-8 flex-row items-center justify-center gap-1 self-start rounded-full px-3 py-1 active:opacity-60',
          strong ? 'bg-primary' : (variant === 'primary') !== selected ? 'bg-accent' : 'bg-background',
          disabled && 'opacity-50',
          focused && 'ring-3 ring-focus-ring',
          className,
        )}
      >
        {icon && <Icon as={icon} className="size-4" />}
        {label && <Text className="shrink">{label}</Text>}
      </Pressable>
    </TextClassContext.Provider>
  );
}
