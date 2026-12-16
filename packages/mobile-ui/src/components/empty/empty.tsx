import type { LucideIcon } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { cn } from '../../lib/cn';
import { Icon } from '../icon/icon';
import { Text } from '../text/text';

export type EmptyProps = {
  title?: string;
  description?: string;
  icon?: LucideIcon;
  /** Instead of `icon`: an Avatar or AvatarGroup. */
  media?: ReactNode;
  /** One to three Buttons, or an Input. */
  children?: ReactNode;
  className?: string;
};

export function Empty({ title, description, icon, media, children, className }: EmptyProps) {
  return (
    <View className={cn('items-center gap-6', className)}>
      <View className="items-center gap-4">
        {media ??
          (icon && (
            <View className="size-10 items-center justify-center rounded-lg bg-muted">
              <Icon as={icon} className="size-6" />
            </View>
          ))}
        {(title || description) && (
          <View className="items-center gap-2">
            {title && (
              <Text role="heading" className="text-center font-sans-medium text-lg">
                {title}
              </Text>
            )}
            {description && <Text className="text-center text-sm leading-relaxed text-muted-foreground">{description}</Text>}
          </View>
        )}
      </View>
      {children && <View className="items-center gap-4 self-stretch">{children}</View>}
    </View>
  );
}
