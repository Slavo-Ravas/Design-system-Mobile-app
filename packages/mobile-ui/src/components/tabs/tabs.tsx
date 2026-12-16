import type { LucideIcon } from 'lucide-react-native';
import { Pressable, ScrollView, View } from 'react-native';

import { BAR_TEXT_LIMIT } from '../../lib/bar-text';
import { cn } from '../../lib/cn';
import { useFocus } from '../../lib/use-focus';
import { BadgeNumber } from '../badge/badge-number';
import { Icon } from '../icon/icon';
import { Text } from '../text/text';

export type TabItem = {
  value: string;
  label: string;
  icon?: LucideIcon;
  /** A number after the label. */
  badge?: number;
  disabled?: boolean;
};

export type TabsProps = {
  items: TabItem[];
  value: string;
  onValueChange: (value: string) => void;
  /** `default` shares the width, for two to four short labels. `underlined` scrolls sideways when the labels do not fit. */
  variant?: 'default' | 'underlined';
  className?: string;
};

/** Only the row of tabs. Show the content for the current `value` under it yourself. */
export function Tabs({ items, value, onValueChange, variant = 'default', className }: TabsProps) {
  const tabs = items.map((item) => (
    <Tab key={item.value} {...item} variant={variant} active={item.value === value} onPress={() => onValueChange(item.value)} />
  ));
  if (variant === 'default') {
    return (
      <View role="tablist" className={cn('flex-row rounded-lg bg-muted p-0.5', className)}>
        {tabs}
      </View>
    );
  }
  return (
    <View role="tablist" className={cn('border-b border-border', className)}>
      <ScrollView
        horizontal
        // The line of the current tab covers the line under the whole row.
        className="-mb-px overflow-visible"
        showsHorizontalScrollIndicator={false} contentContainerClassName="px-4">
        {tabs}
      </ScrollView>
    </View>
  );
}

type TabProps = Omit<TabItem, 'value'> & { variant: 'default' | 'underlined'; active: boolean; onPress: () => void };

function Tab({ label, icon, badge, disabled = false, variant, active, onPress }: TabProps) {
  const [focused, focusProps] = useFocus({});
  return (
    <Pressable
      {...focusProps}
      role="tab"
      accessibilityLabel={badge === undefined ? label : `${label}, ${badge}`}
      accessibilityState={{ selected: active, disabled }}
      disabled={disabled}
      hitSlop={variant === 'default' ? { top: 10, bottom: 10 } : { top: 6, bottom: 6 }}
      needsOffscreenAlphaCompositing
      onPress={onPress}
      className={cn(
        'flex-row items-center justify-center gap-2 px-2 active:opacity-60',
        variant === 'default' && 'min-h-7 flex-1 rounded-md py-1',
        variant === 'default' && active && 'bg-field shadow-sm',
        variant === 'underlined' && 'min-h-9 border-b-2 border-transparent pt-2 pb-1.5',
        variant === 'underlined' && active && 'border-primary',
        disabled && 'opacity-50',
        focused && 'rounded-md ring-3 ring-focus-ring',
      )}
    >
      {icon && <Icon as={icon} className="size-4" />}
      <Text variant="small" numberOfLines={1} maxFontSizeMultiplier={BAR_TEXT_LIMIT} className="shrink">
        {label}
      </Text>
      {badge !== undefined && <BadgeNumber badgeText={badge} variant="secondary" className="self-center" />}
    </Pressable>
  );
}
