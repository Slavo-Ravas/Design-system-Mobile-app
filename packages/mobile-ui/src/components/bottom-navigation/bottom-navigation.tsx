import type { LucideIcon } from 'lucide-react-native';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BAR_TEXT_LIMIT } from '../../lib/bar-text';
import { cn } from '../../lib/cn';
import { useFocus } from '../../lib/use-focus';
import { Icon } from '../icon/icon';
import { Text } from '../text/text';

export type BottomNavigationItem = { value: string; label: string; icon: LucideIcon; disabled?: boolean };

export type BottomNavigationProps = {
  /** Three to five main sections. */
  items: BottomNavigationItem[];
  value: string;
  onValueChange: (value: string) => void;
  /** Hidden labels are still read by screen readers. */
  showLabel?: boolean;
  className?: string;
};

export function BottomNavigation({ items, value, onValueChange, showLabel = true, className }: BottomNavigationProps) {
  const { bottom } = useSafeAreaInsets();
  return (
    <View style={{ paddingBottom: bottom }} className={cn('border-t border-border bg-background', className)}>
      <View role="tablist" className="flex-row px-1 pt-0.75 pb-1">
        {items.map((item) => (
          <Item key={item.value} {...item} active={item.value === value} showLabel={showLabel} onPress={() => onValueChange(item.value)} />
        ))}
      </View>
    </View>
  );
}

type ItemProps = BottomNavigationItem & { active: boolean; showLabel: boolean; onPress: () => void };

function Item({ label, icon, disabled = false, active, showLabel, onPress }: ItemProps) {
  const [focused, focusProps] = useFocus({});
  return (
    <Pressable
      {...focusProps}
      role="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected: active, disabled }}
      disabled={disabled}
      onPress={onPress}
      className={cn(
        'min-h-12 flex-1 items-center justify-center gap-0.5 rounded-sm px-1 pt-1 pb-0.5 active:bg-muted',
        active && 'bg-muted',
        focused && 'ring-3 ring-focus-ring',
      )}
    >
      {({ pressed }) => {
        const highlighted = active || pressed;
        return (
          <>
            <Icon as={icon} className={highlighted ? 'text-primary' : 'text-muted-foreground'} />
            {showLabel && (
              <Text
                maxFontSizeMultiplier={BAR_TEXT_LIMIT}
                numberOfLines={1}
                className={cn(
                  'font-sans-semibold text-xs',
                  highlighted && 'text-primary',
                  disabled && 'text-muted-foreground',
                )}
              >
                {label}
              </Text>
            )}
          </>
        );
      }}
    </Pressable>
  );
}
