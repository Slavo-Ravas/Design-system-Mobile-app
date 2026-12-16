import { View } from 'react-native';
import Svg, { Line, Path } from 'react-native-svg';

import { cn } from '../../lib/cn';
import { Text } from '../text/text';
import { ChartLegend, ChartText } from './chart-parts';
import { type ChartSlice, colorAt, useChartColors } from './chart-theme';
import { polar, ringPath, sector } from './geometry';

/** Large number in the middle of a ring. */
export function CenterText({ text, description, large = false }: { text?: string; description?: string; large?: boolean }) {
  if (!text) return null;
  return (
    <View pointerEvents="none" className={cn('absolute inset-0 items-center justify-center', large && 'pt-1')}>
      <Text numberOfLines={1} maxFontSizeMultiplier={1.5} className={cn('font-sans-bold', large ? '-mb-1 text-4xl' : 'text-3xl')}>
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
  /** `inside` writes names into the slices, `outside` adds values around them. A donut has only the values. */
  labels?: 'none' | 'inside' | 'outside';
  /** Donut only. */
  centerText?: string;
  centerDescription?: string;
  /** Slice to point out. */
  activeIndex?: number;
  /** Makes slices react to a tap. Offer the same choice in another way too, for example with a Select. */
  onActiveIndexChange?: (index: number) => void;
  showLegend?: boolean;
  /** Width and height in points. By default the size from Figma. */
  size?: number;
  formatValue?: (value: number) => string;
  className?: string;
};

function slices(data: ChartSlice[]) {
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;
  let used = 0;
  return data.map((d, index) => {
    const { start, end } = sector(used / total, (used + d.value) / total);
    used += d.value;
    return { ...d, start, end, middle: (start + end) / 2, color: colorAt(index, d.color) };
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
  size: ownSize,
  formatValue = String,
  className,
}: PieChartProps) {
  const colors = useChartColors();
  const donut = variant === 'donut';
  const interactive = donut && Boolean(onActiveIndexChange);
  // Room for the pointed out slice or the values around.
  const room = labels === 'outside' ? 44 : interactive ? 28 : activeIndex !== undefined ? 14 : 1;
  const size = ownSize ?? 2 * (room + (interactive ? 116 : donut || labels === 'outside' ? 96 : 106.5));
  const center = size / 2;
  const outer = center - room;
  const inner = donut ? outer * (innerData ? 0.78 : interactive ? 0.517 : 0.63) : 0;
  const parts = slices(data);
  return (
    <View className={cn('items-center', className)}>
      <View accessible role="img" accessibilityLabel={`${accessibilityLabel}. ${data.map((d) => `${d.label}: ${formatValue(d.value)}`).join('. ')}`}>
        <Svg width={size} height={size}>
          {parts.map((part, index) => (
            <Path
              key={part.label}
              d={ringPath(center, outer + (index === activeIndex ? (interactive ? 10 : 11.4) : 0), inner, part.start, part.end)}
              fill={colors.chart[part.color]}
              stroke={colors.background}
              strokeWidth={activeIndex === undefined ? 1 : 5}
              onPress={onActiveIndexChange && (() => onActiveIndexChange(index))}
            />
          ))}
          {interactive && activeIndex !== undefined && parts[activeIndex] && (
            <Path
              d={ringPath(center, outer + 25, outer + 12, parts[activeIndex].start, parts[activeIndex].end)}
              fill={colors.chart[parts[activeIndex].color]}
              stroke={colors.background}
              strokeWidth={5}
            />
          )}
          {innerData &&
            slices(innerData).map((part) => (
              <Path key={part.label} d={ringPath(center, (outer * 2) / 3, 0, part.start, part.end)} fill={colors.chart[part.color]} stroke={colors.background} strokeWidth={1} />
            ))}
          {labels === 'outside' &&
            parts.map((part) => {
              const a = polar(center, outer, part.middle);
              const b = polar(center, outer + 20, part.middle);
              return <Line key={part.label} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={colors.chart[part.color]} />;
            })}
        </Svg>
        {labels !== 'none' &&
          !donut &&
          parts.map((part) => {
            const point = polar(center, outer * 0.52, part.middle);
            return (
              <View key={part.label} pointerEvents="none" style={{ position: 'absolute', width: 64, left: point.x - 32, top: point.y - 8 }}>
                <ChartText className="text-center text-destructive-foreground">{part.label}</ChartText>
              </View>
            );
          })}
        {labels === 'outside' &&
          parts.map((part) => {
            // The number continues where the line ends, away from the middle.
            const point = polar(center, outer + 20, part.middle);
            const right = point.x >= center;
            return (
              <View key={part.label} pointerEvents="none" style={{ position: 'absolute', width: 64, left: right ? point.x : point.x - 64, bottom: size - point.y - 2 }}>
                <ChartText className={right ? 'text-left' : 'text-right'}>{formatValue(part.value)}</ChartText>
              </View>
            );
          })}
        {donut && !innerData && <CenterText text={centerText} description={centerDescription} />}
      </View>
      {showLegend && <ChartLegend items={data} className="mt-9" />}
    </View>
  );
}
