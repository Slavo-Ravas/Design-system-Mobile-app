import { ArrowLeft, type LucideIcon } from 'lucide-react-native';
import { type ReactNode, useState } from 'react';
import { type LayoutChangeEvent, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BAR_TEXT_LIMIT } from '../../lib/bar-text';
import { cn } from '../../lib/cn';
import { Button } from '../button/button';
import { Text } from '../text/text';

type Action = { icon: LucideIcon; accessibilityLabel: string; onPress: () => void; disabled?: boolean };

export type TopBarProps = {
  title?: string;
  /** A second, quieter line under the title. */
  supportedText?: string;
  /** Shows the back arrow. */
  onBackPress?: () => void;
  /** Read by screen readers on the back arrow. Translate it. */
  backLabel?: string;
  /** Replaces the back arrow, for example with an avatar. */
  left?: ReactNode;
  /** One text action on the right. */
  actionText?: string;
  onActionPress?: () => void;
  /** One or two icon actions on the right. */
  actionButtons?: [Action] | [Action, Action];
  /** Set to true once the content under the bar has scrolled. Adds a background and a line. */
  scroll?: boolean;
  className?: string;
};

export function TopBar({
  title,
  supportedText,
  onBackPress,
  backLabel = 'Back',
  left,
  actionText,
  onActionPress,
  actionButtons,
  scroll = false,
  className,
}: TopBarProps) {
  const { top } = useSafeAreaInsets();
  // Both sides get the width of the wider one. That keeps the title in the middle and off the buttons.
  const [widths, setWidths] = useState({ left: 0, right: 0 });
  const measure = (side: 'left' | 'right') => (event: LayoutChangeEvent) => {
    const { width } = event.nativeEvent.layout;
    setWidths((current) => (current[side] === width ? current : { ...current, [side]: width }));
  };
  const minWidth = Math.max(widths.left, widths.right);
  return (
    <View
      style={{ paddingTop: top }}
      className={cn('border-b border-transparent', scroll && 'border-border bg-background', className)}
    >
      {/* The border is drawn over the last point of the bar, as in Figma. */}
      <View className="-mb-px min-h-13 flex-row items-center gap-2 px-4">
        <View className="flex-1 flex-row" style={{ minWidth }}>
          <View className="flex-row" onLayout={measure('left')}>
          {left ??
            (onBackPress && (
              <Button version="icon" size="medium" variant="secondary" leftIcon={ArrowLeft} accessibilityLabel={backLabel} onPress={onBackPress} />
            ))}
          </View>
        </View>
        <View className="shrink items-center">
          {title && (
            <Text role="heading" maxFontSizeMultiplier={BAR_TEXT_LIMIT} numberOfLines={1} className="font-sans-bold text-sm">
              {title}
            </Text>
          )}
          {supportedText && (
            <Text maxFontSizeMultiplier={BAR_TEXT_LIMIT} numberOfLines={1} className="text-xs text-muted-foreground">
              {supportedText}
            </Text>
          )}
        </View>
        <View className="flex-1 flex-row justify-end" style={{ minWidth }}>
          <View className="flex-row gap-1" onLayout={measure('right')}>
          {actionText && (
            <Button
              size="medium"
              variant="link"
              buttonText={actionText}
              maxFontSizeMultiplier={BAR_TEXT_LIMIT}
              onPress={onActionPress}
              className="-mr-4"
            />
          )}
          {actionButtons?.map(({ icon, ...action }) => (
            <Button key={action.accessibilityLabel} version="icon" size="medium" variant="ghost" leftIcon={icon} {...action} />
          ))}
          </View>
        </View>
      </View>
    </View>
  );
}
