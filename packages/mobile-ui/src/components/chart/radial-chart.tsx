import { View } from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';

import { cn } from '../../lib/cn';
import { Text } from '../text/text';
import { ChartLegend, ChartText } from './chart-parts';
import { type ChartSlice, colorAt, useChartColors } from './chart-theme';
import { polar, ringPath } from './geometry';
import { CenterText } from './pie-chart';

export type RadialChartProps = {
  /** One ring for each item, up to five. With `stacked` they share one half ring. */
  data: ChartSlice[];
  /** What the chart shows. Screen readers read it together with all values. */
  accessibilityLabel: string;
  /** Value of a full ring. By default the highest value. */
  max?: number;
  stacked?: boolean;
  /** The gray rest of each ring. */
  showTrack?: boolean;
  showGrid?: boolean;
  /** Writes names next to the rings. A full ring then takes three quarters of the circle. */
  showLabels?: boolean;
  centerText?: string;
  centerDescription?: string;
  /** Thickness of one ring in points. */
  thickness?: number;
  showLegend?: boolean;
  size?: number;
  formatValue?: (value: number) => string;
  className?: string;
};

const GAP = 4;

/** How far each thing is from its goal. One ring with a number in the middle works best on a phone. */
export function RadialChart({
  data,
  accessibilityLabel,
  max = Math.max(...data.map((d) => d.value)),
  stacked = false,
  showTrack = true,
  showGrid = false,
  showLabels = false,
  centerText,
  centerDescription,
  thickness = 12,
  showLegend = data.length > 1,
  size = 200,
  formatValue = String,
  className,
}: RadialChartProps) {
  const colors = useChartColors();
  const center = size / 2;
  const turn = showLabels ? 270 : 360;
  const outerOf = (index: number) => center - 1 - index * (thickness + GAP);
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;
  const half = stacked ? size / 2 + 8 : size;
  /** Where the part of a half circle starts and, for the next index, where it ends. */
  const angleOf = (index: number) => -90 + (data.slice(0, index).reduce((sum, d) => sum + d.value, 0) / total) * 180;

  return (
    <View className={cn('items-center gap-4', className)}>
      <View
        accessible
        role="img"
        accessibilityLabel={`${accessibilityLabel}. ${data.map((d) => `${d.label}: ${formatValue(d.value)}`).join('. ')}`}
        style={{ width: size, height: half }}
      >
        <Svg width={size} height={half}>
          {showGrid &&
            Array.from({ length: 12 }, (_, i) => {
              const a = polar(center, outerOf(data.length - 1) - thickness, i * 30);
              const b = polar(center, center, i * 30);
              return <Line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={colors.border} />;
            })}
          {data.map((item, index) => {
            const fill = colors.chart[colorAt(index, item.color)];
            if (stacked) {
              const ring = ringPath(center, center - 1, center - 1 - thickness * 2, angleOf(index), angleOf(index + 1));
              return <Path key={item.label} d={ring} fill={fill} stroke={colors.background} strokeWidth={2} />;
            }
            const outer = outerOf(index);
            return [
              showTrack && !showGrid && <Path key={`${item.label}-track`} d={ringPath(center, outer, outer - thickness, 0, turn)} fill={colors.muted} />,
              showGrid && <Circle key={`${item.label}-grid`} cx={center} cy={center} r={outer - thickness / 2} stroke={colors.border} fill="none" />,
              <Path key={item.label} d={ringPath(center, outer, outer - thickness, 0, Math.min(1, item.value / max) * turn)} fill={fill} />,
            ];
          })}
        </Svg>
        {showLabels &&
          data.map((item, index) => (
            <View key={item.label} style={{ position: 'absolute', right: center + 6, top: center - outerOf(index) + thickness / 2 - 8, width: center - 8 }}>
              <ChartText className="text-right">{item.label}</ChartText>
            </View>
          ))}
        {centerText &&
          (stacked ? (
            <View pointerEvents="none" className="absolute inset-x-0 bottom-0 items-center">
              <Text numberOfLines={1} maxFontSizeMultiplier={1.5} className="font-sans-bold text-2xl">
                {centerText}
              </Text>
              {centerDescription && <ChartText className="text-muted-foreground">{centerDescription}</ChartText>}
            </View>
          ) : (
            <CenterText text={centerText} description={centerDescription} />
          ))}
      </View>
      {showLegend && <ChartLegend items={data} />}
    </View>
  );
}
