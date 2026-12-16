import { cva } from 'class-variance-authority';
import { CircleAlert, CircleCheck, Info, type LucideIcon, TriangleAlert } from 'lucide-react-native';
import { View } from 'react-native';

import { cn } from '../../lib/cn';
import { Button } from '../button/button';
import { Icon } from '../icon/icon';
import { Text } from '../text/text';

const container = cva('flex-row items-center gap-3 rounded-2xl border px-3.75 py-2.75', {
  variants: {
    variant: {
      default: 'border-border bg-card',
      success: 'border-success bg-success-foreground',
      warning: 'border-warning bg-warning-foreground',
      error: 'border-destructive bg-destructive-surface',
      info: 'border-info bg-info-foreground',
    },
  },
});

const COLOR = {
  default: 'text-foreground',
  success: 'text-success',
  warning: 'text-warning',
  error: 'text-destructive',
  info: 'text-info',
} as const;

const ICON = { default: CircleCheck, success: CircleCheck, warning: TriangleAlert, error: CircleAlert, info: Info };

export type AlertProps = {
  variant?: keyof typeof COLOR;
  title?: string;
  description?: string;
  /** Each variant has its own icon. Pass another one, or `false` for none. */
  icon?: LucideIcon | false;
  buttonText?: string;
  onButtonPress?: () => void;
  className?: string;
};

export function Alert({ variant = 'default', title, description, icon, buttonText, onButtonPress, className }: AlertProps) {
  const color = COLOR[variant];
  const shownIcon = icon ?? ICON[variant];
  return (
    <View role="alert" accessibilityLiveRegion="polite" className={cn(container({ variant }), className)}>
      <View className="flex-1 flex-row gap-2">
        {shownIcon && (
          <View className="mt-0.5">
            <Icon as={shownIcon} className={cn('size-4', color)} />
          </View>
        )}
        <View className="flex-1 gap-1">
          {title && (
            <Text variant="small" className={color}>
              {title}
            </Text>
          )}
          {description && (
            <Text className={cn('text-sm', variant === 'default' ? 'text-muted-foreground' : color)}>{description}</Text>
          )}
        </View>
      </View>
      {buttonText && (
        <Button
          size="small"
          variant="outline"
          buttonText={buttonText}
          onPress={onButtonPress}
          // Colored alerts stay light in dark, where the outline button is white text without a background.
          className={variant === 'default' ? undefined : 'dark:bg-background'}
        />
      )}
    </View>
  );
}
