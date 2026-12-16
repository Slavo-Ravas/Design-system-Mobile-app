import { cva } from 'class-variance-authority';
import { BadgeCheck } from 'lucide-react-native';
import { View } from 'react-native';

import { cn } from '../../lib/cn';
import { Icon } from '../icon/icon';
import { Text } from '../text/text';
import { type BadgeProps, container, content } from './badge';

const shape = cva('min-h-5 min-w-5 justify-center px-1 py-0.5', {
  variants: { outline: { true: 'px-0.75 py-0.25', false: '' } },
});

export type BadgeNumberProps = {
  /** Number to show. Above 99 it says "99+". */
  badgeText?: number;
  /** `verified` shows its icon instead of a number. */
  variant?: BadgeProps['variant'];
  /** Says what the number counts, for example "3 unread messages". */
  accessibilityLabel?: string;
  className?: string;
};

export function BadgeNumber({ badgeText = 0, variant = 'default', accessibilityLabel, className }: BadgeNumberProps) {
  return (
    <View
      accessible={Boolean(accessibilityLabel)}
      accessibilityLabel={accessibilityLabel}
      className={cn(container({ variant }), shape({ outline: variant === 'outline' }), className)}
    >
      {variant === 'verified' ? (
        <Icon as={BadgeCheck} className="size-3 text-verified-foreground" />
      ) : (
        <Text className={content({ variant })}>{badgeText > 99 ? '99+' : badgeText}</Text>
      )}
    </View>
  );
}
