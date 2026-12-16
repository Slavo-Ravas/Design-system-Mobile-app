import { View } from 'react-native';
import Svg, { Line, Path } from 'react-native-svg';

import { cn } from '../../lib/cn';
import { Text } from '../text/text';
import { ChartLegend, ChartText } from './chart-parts';
import { type ChartSlice, colorAt, useChartColors } from './chart-theme';
import { polar, ringPath } from './geometry';

/** Large number in the middle of a ring. */
export function CenterText({ text, description }: { text?: string; description?: string }) {
  if (!text) return null;
  return (
    <View pointerEvents="none" className="absolute inset-0 items-center justify-center">
      <Text numberOfLines={1} maxFontSizeMultiplier={1.5} className="font-sans-bold text-3xl">
        {text}
      </Text>
      {description && <ChartText className="text-muted-foreground">{description}</ChartText>}
    </View>
  );
}

export type PieChartProps = {
  data: ChartSlice[];
  /** What the chart shows. Screen readers read it together with all values. */
  accessibilityLabel: string;
  variant?: 'pie' | 'donut';
  /** A second pie inside the donut, such as last year. */
  innerData?: ChartSlice[];
  /** `inside` writes names into the slices, `outside` values around them. */
  labels?: 'none' | 'inside' | 'outside';
  /** Donut only. */
  centerText?: string;
  centerDescription?: string;
  /** Slice to point out. */
  activeIndex?: number;
  /** Makes slices react to a tap. Offer the same choice in another way too, for example with a Select. */
  onActiveIndexChange?: (index: number) => void;
  showLegend?: boolean;
  /** Width and height in points. */
  size?: number;
  formatValue?: (value: number) => string;
  className?: string;
};

function slices(data: ChartSlice[]) {
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;
  let angle = 0;
  return data.map((d, index) => {
    const start = angle;
    angle += (d.value / total) * 360;
    return { ...d, start, end: angle, middle: (start + angle) / 2, color: colorAt(index, d.color) };
  });
}

/** Parts of a whole. Best with two to five parts. */
export function PieChart({
  data,
  accessibilityLabel,
  variant = 'pie',
  innerData,
  labels = 'none',
  centerText,
  centerDescription,
  activeIndex,
  onActiveIndexChange,
  showLegend = true,
  size = 220,
  formatValue = String,
  className,
}: PieChartProps) {
  const colors = useChartColors();
  const center = size / 2;
  // Room for the pointed out slice or the values around.
  const outer = center - (labels === 'outside' ? 32 : activeIndex !== undefined || onActiveIndexChange ? 12 : 1);
  const inner = variant === 'donut' ? outer * (innerData ? 0.78 : 0.63) : 0;
  const parts = slices(data);
  return (
    <View className={cn('items-center gap-6', className)}>
      <View accessible role="img" accessibilityLabel={`${accessibilityLabel}. ${data.map((d) => `${d.label}: ${formatValue(d.value)}`).join('. ')}`}>
        <Svg width={size} height={size}>
          {parts.map((part, index) => (
            <Path
              key={part.label}
              d={ringPath(center, outer + (index === activeIndex ? 10 : 0), inner, part.start, part.end)}
              fill={colors.chart[part.color]}
              stroke={colors.background}
              strokeWidth={activeIndex === undefined ? 1 : 4}
              onPress={onActiveIndexChange && (() => onActiveIndexChange(index))}
            />
          ))}
          {innerData &&
            slices(innerData).map((part) => (
              <Path key={part.label} d={ringPath(center, outer * 0.66, 0, part.start, part.end)} fill={colors.chart[part.color]} stroke={colors.background} strokeWidth={1} />
            ))}
          {labels === 'outside' &&
            parts.map((part) => {
              const a = polar(center, outer + 2, part.middle);
              const b = polar(center, outer + 10, part.middle);
              return <Line key={part.label} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={colors.chart[part.color]} />;
            })}
        </Svg>
        {labels !== 'none' &&
          parts.map((part) => {
            const point = polar(center, labels === 'outside' ? outer + 20 : (outer + inner) / 2 + (inner ? 0 : outer * 0.12), part.middle);
            return (
              <View key={part.label} pointerEvents="none" style={{ position: 'absolute', width: 64, left: point.x - 32, top: point.y - 8 }}>
                <ChartText className={cn('text-center', labels === 'inside' && 'text-destructive-foreground')}>
                  {labels === 'inside' ? part.label : formatValue(part.value)}
                </ChartText>
              </View>
            );
          })}
        {variant === 'donut' && !innerData && <CenterText text={centerText} description={centerDescription} />}
      </View>
      {showLegend && <ChartLegend items={data} />}
    </View>
  );
}
