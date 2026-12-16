import { cva } from 'class-variance-authority';
import { BadgeCheck, type LucideIcon } from 'lucide-react-native';
import { View } from 'react-native';

import { cn } from '../../lib/cn';
import { Icon } from '../icon/icon';
import { Text, TextClassContext } from '../text/text';

export const container = cva('flex-row items-center gap-1 self-start rounded-full px-2 py-0.5', {
  variants: {
    variant: {
      default: 'bg-primary',
      secondary: 'bg-secondary',
      outline: 'border border-border bg-background px-1.75 py-0.25',
      verified: 'bg-info',
      success: 'bg-success',
      pending: 'bg-warning',
      error: 'bg-destructive-fill',
      info: 'bg-info',
    },
  },
});

export const content = cva('shrink font-sans-semibold text-xs', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      secondary: 'text-secondary-foreground',
      outline: 'text-foreground',
      verified: 'text-verified-foreground',
      success: 'text-success-foreground',
      pending: 'text-warning-foreground',
      error: 'text-destructive-foreground',
      info: 'text-info-foreground',
    },
  },
});

export type BadgeProps = {
  label: string;
  variant?: 'default' | 'secondary' | 'outline' | 'verified' | 'success' | 'pending' | 'error' | 'info';
  /** `verified` has its own icon. */
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
  className?: string;
};

export function Badge({ label, variant = 'default', leftIcon, rightIcon, className }: BadgeProps) {
  const left = leftIcon ?? (variant === 'verified' ? BadgeCheck : undefined);
  return (
    <TextClassContext.Provider value={content({ variant })}>
      <View className={cn(container({ variant }), className)}>
        {left && <Icon as={left} className="size-3" />}
        <Text>{label}</Text>
        {rightIcon && <Icon as={rightIcon} className="size-3" />}
      </View>
    </TextClassContext.Provider>
  );
}
