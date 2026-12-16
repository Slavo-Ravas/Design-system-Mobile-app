import { TrendingUp, type LucideIcon } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { BAR_TEXT_LIMIT } from '../../lib/bar-text';
import { cn } from '../../lib/cn';
import { Divider } from '../divider/divider';
import { Icon } from '../icon/icon';
import { Text, type TextProps } from '../text/text';
import { type ChartColor, colorAt, FILL } from './chart-theme';

/** Text inside a chart. It grows up to 150 %, because labels have a fixed place. */
export function ChartText({ className, ...props }: TextProps) {
  return <Text numberOfLines={1} maxFontSizeMultiplier={BAR_TEXT_LIMIT} className={cn('text-xs', className)} {...props} />;
}

export type ChartLegendProps = { items: { label: string; color?: ChartColor; icon?: LucideIcon }[]; className?: string };

/** Which color means what. */
export function ChartLegend({ items, className }: ChartLegendProps) {
  return (
    <View className={cn('flex-row flex-wrap justify-center gap-4', className)}>
      {items.map((item, index) => (
        <View key={item.label} className="flex-row items-center gap-1.5">
          {item.icon ? <Icon as={item.icon} className="size-3 text-muted-foreground" /> : <View className={cn('size-2 rounded-xs', FILL[colorAt(index, item.color)])} />}
          <Text className="text-xs">{item.label}</Text>
        </View>
      ))}
    </View>
  );
}

export type ChartTooltipProps = {
  header?: string;
  items: { label: string; value: string; color?: ChartColor }[];
  /** Last line, for example the sum. */
  total?: { label: string; value: string };
  className?: string;
};

/** Exact values of one place in a chart. */
export function ChartTooltip({ header, items, total, className }: ChartTooltipProps) {
  return (
    <View className={cn('min-w-32 gap-1.5 rounded-md border border-border/50 bg-popover px-2.25 py-1.25 shadow-lg', className)}>
      {header && <ChartText className="font-sans-medium text-popover-foreground">{header}</ChartText>}
      {items.map((item, index) => (
        <View key={item.label} className="-my-0.5 flex-row items-center gap-2">
          <View className={cn('size-2 rounded-xs', FILL[colorAt(index, item.color)])} />
          <ChartText className="flex-1 text-muted-foreground">{item.label}</ChartText>
          <ChartText className="font-sans-medium text-popover-foreground">{item.value}</ChartText>
        </View>
      ))}
      {total && (
        <>
          <Divider />
          <View className="-my-0.5 flex-row items-center gap-2">
            <ChartText className="flex-1 font-sans-medium text-popover-foreground">{total.label}</ChartText>
            <ChartText className="font-sans-medium text-popover-foreground">{total.value}</ChartText>
          </View>
        </>
      )}
    </View>
  );
}

export type ChartCardProps = {
  title: string;
  description?: string;
  /** The main finding in words, for example "Up by 5.2 % this month". */
  footerText?: string;
  footerIcon?: LucideIcon;
  footerDescription?: string;
  /** One chart. */
  children: ReactNode;
  className?: string;
};

/** A card with a heading and a conclusion around one chart. */
export function ChartCard({ title, description, footerText, footerIcon = TrendingUp, footerDescription, children, className }: ChartCardProps) {
  return (
    <View className={cn('gap-6 rounded-lg border border-border bg-background p-5.75', className)}>
      <View className="gap-0.5">
        <Text role="heading" className="-mt-1 font-sans-semibold text-base">
          {title}
        </Text>
        {description && <Text className="text-sm text-muted-foreground">{description}</Text>}
      </View>
      {children}
      {(footerText || footerDescription) && (
        <View className="gap-2">
          {footerText && (
            <View className="-my-0.5 flex-row items-center gap-2">
              <Text variant="small" className="shrink">
                {footerText}
              </Text>
              <Icon as={footerIcon} className="size-4" />
            </View>
          )}
          {footerDescription && <Text className="-my-0.75 text-sm text-muted-foreground">{footerDescription}</Text>}
        </View>
      )}
    </View>
  );
}
