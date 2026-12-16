import { ChevronRight, type LucideIcon } from 'lucide-react-native';
import { Children, Fragment, type ReactNode } from 'react';
import { Image, type ImageSourcePropType, Pressable, View } from 'react-native';

import { cn } from '../../lib/cn';
import { useFocus } from '../../lib/use-focus';
import { Divider } from '../divider/divider';
import { Icon } from '../icon/icon';
import { Text } from '../text/text';

export type ItemMediaProps = { icon: LucideIcon; /** Puts the icon in a small box. */ boxed?: boolean } | { image: ImageSourcePropType };

/** Picture at the start of an Item. Use an Avatar directly for people. */
export function ItemMedia(props: ItemMediaProps) {
  if ('image' in props) return <Image source={props.image} className="size-10 rounded-sm" />;
  if (props.boxed === false) return <Icon as={props.icon} className="size-5" />;
  return (
    <View className="size-8 items-center justify-center rounded-sm border border-border bg-muted">
      <Icon as={props.icon} className="size-4" />
    </View>
  );
}

export type ItemProps = {
  title?: string;
  description?: string;
  /** ItemMedia or an Avatar. */
  media?: ReactNode;
  /** Small Buttons, a Switch, a Badge or an Icon at the end. */
  actions?: ReactNode;
  variant?: 'default' | 'outline' | 'muted';
  size?: 'default' | 'small';
  /** Makes the whole row one button. Then do not put other buttons in `actions`. */
  onPress?: () => void;
  disabled?: boolean;
  className?: string;
};

export function Item({ title, description, media, actions, variant = 'default', size = 'default', onPress, disabled = false, className }: ItemProps) {
  const [focused, focusProps] = useFocus({});
  const classes = cn(
    'min-h-control flex-row items-center rounded-md',
    size === 'small' ? 'gap-2.5 px-4 py-3' : 'gap-4 p-4',
    variant === 'outline' && (size === 'small' ? 'border border-border px-3.75 py-2.75' : 'border border-border p-3.75'),
    variant === 'muted' && 'bg-muted/50',
    disabled && 'opacity-50',
    focused && 'ring-3 ring-focus-ring',
    onPress && 'active:bg-accent',
    className,
  );
  const body = (
    <>
      {media && <View className={title && description ? 'self-start' : undefined}>{media}</View>}
      <View className={cn('flex-1', title && (description ? '-mt-0.5 gap-0.5' : '-my-0.5'))}>
        {title && <Text variant="small">{title}</Text>}
        {description && <Text className="text-sm text-muted-foreground">{description}</Text>}
      </View>
      {/* A 48 high button does not make the row taller than in Figma. */}
      {actions && <View className="-my-1 flex-row items-center gap-2">{actions}</View>}
    </>
  );
  if (!onPress) return <View className={classes}>{body}</View>;
  return (
    <Pressable
      {...focusProps}
      role="button"
      disabled={disabled}
      accessibilityState={{ disabled }}
      needsOffscreenAlphaCompositing
      onPress={onPress}
      className={classes}
    >
      {body}
    </Pressable>
  );
}

export type ItemGroupProps = { showSeparators?: boolean; children: ReactNode; className?: string };

/** Items under each other with lines between them. For long lists use FlashList in the app. */
export function ItemGroup({ showSeparators = true, children, className }: ItemGroupProps) {
  return (
    <View className={className}>
      {Children.toArray(children).map((child, index) => (
        <Fragment key={index}>
          {showSeparators && index > 0 && <Divider />}
          {child}
        </Fragment>
      ))}
    </View>
  );
}

export type ActionItemProps = { title: string; icon?: LucideIcon; onPress: () => void; disabled?: boolean; className?: string };

/** A bordered row that leads somewhere. */
export function ActionItem({ title, icon, onPress, disabled = false, className }: ActionItemProps) {
  const [focused, focusProps] = useFocus({});
  const color = disabled && 'text-muted-foreground';
  return (
    <Pressable
      {...focusProps}
      role="button"
      disabled={disabled}
      accessibilityState={{ disabled }}
      hitSlop={{ top: 2, bottom: 2 }}
      onPress={onPress}
      className={cn(
        'min-h-11 flex-row items-center gap-3 rounded-md border border-border px-2.75 py-2.5 active:bg-accent',
        focused && 'ring-3 ring-focus-ring',
        className,
      )}
    >
      {icon && <Icon as={icon} className={cn('size-5', color)} />}
      <Text variant="small" className={cn('flex-1', color)}>
        {title}
      </Text>
      <Icon as={ChevronRight} className={cn('size-4', color)} />
    </Pressable>
  );
}

export function ActionItemGroup({ children, className }: { children: ReactNode; className?: string }) {
  return <View className={cn('gap-2', className)}>{children}</View>;
}
