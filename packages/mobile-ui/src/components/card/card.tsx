import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';

import { cn } from '../../lib/cn';
import { Text } from '../text/text';

export type CardProps = ViewProps & {
  title?: string;
  description?: string;
  /** Usually one or two Buttons. */
  footer?: ReactNode;
  className?: string;
};

export function Card({ title, description, footer, children, className, ...props }: CardProps) {
  return (
    <View className={cn('gap-6 rounded-xl border border-border bg-card p-5.75 shadow-sm', className)} {...props}>
      {(title || description) && (
        <View className="gap-0.5">
          {title && (
            <Text role="heading" className="-mt-1 font-sans-semibold text-base text-card-foreground">
              {title}
            </Text>
          )}
          {description && <Text className="text-sm text-muted-foreground">{description}</Text>}
        </View>
      )}
      {children && <View>{children}</View>}
      {footer && <View>{footer}</View>}
    </View>
  );
}
