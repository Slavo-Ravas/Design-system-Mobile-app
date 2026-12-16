import { Fragment } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Line, Polygon } from 'react-native-svg';

import { cn } from '../../lib/cn';
import { ChartLegend, ChartText } from './chart-parts';
import { type ChartPoint, type ChartSeries, colorAt, useChartColors, useChartTextScale } from './chart-theme';
import { niceScale, polar } from './geometry';

export type RadarChartProps = {
  /** Three to eight qualities, each with one value for each series. */
  data: ChartPoint[];
  series: ChartSeries[];
  /** What the chart shows. Screen readers read it together with all values. */
  accessibilityLabel: string;
  grid?: 'polygon' | 'circle' | 'none';
  /** Tints the grid with the first color. */
  gridFilled?: boolean;
  /** Lines from the middle to each quality. */
  showAxes?: boolean;
  /** Without a fill only the outline is drawn. Better for more series. */
  filled?: boolean;
  showDots?: boolean;
  /** Writes the values next to the names. */
  showValues?: boolean;
  showLegend?: boolean;
  size?: number;
  formatValue?: (value: number) => string;
  className?: string;
};

/** Compares the profile of one to three things over the same qualities. */
export function RadarChart({
  data,
  series,
  accessibilityLabel,
  grid = 'polygon',
  gridFilled = false,
  showAxes = true,
  filled = true,
  showDots = false,
  showValues = false,
  showLegend = true,
  size = 260,
  formatValue = String,
  className,
}: RadarChartProps) {
  const colors = useChartColors();
  const scale = useChartTextScale();
  const center = size / 2;
  const radius = center - 36;
  const { max, ticks } = niceScale(data.flatMap((d) => d.values));
  const angle = (index: number) => (index / data.length) * 360;
  const at = (value: number, index: number) => polar(center, (value / max) * radius, angle(index));
  const polygon = (value: (index: number) => number) =>
    data
      .map((_, index) => at(value(index), index))
      .map((point) => `${point.x},${point.y}`)
      .join(' ');

  return (
    <View className={cn('items-center gap-4', className)}>
      <View
        accessible
        role="img"
        accessibilityLabel={`${accessibilityLabel}. ${data.map((d) => `${d.label}: ${d.values.map((v, i) => `${series[i]?.label} ${formatValue(v)}`).join(', ')}`).join('. ')}`}
      >
        <Svg width={size} height={size}>
          {grid !== 'none' &&
            ticks.slice(1).map((tick) => {
              const look = { stroke: colors.border, fill: gridFilled ? colors.chart[1] : 'none', fillOpacity: 0.1 };
              return grid === 'circle' ? (
                <Circle key={tick} cx={center} cy={center} r={(tick / max) * radius} {...look} />
              ) : (
                <Polygon key={tick} points={polygon(() => tick)} {...look} />
              );
            })}
          {showAxes &&
            grid !== 'none' &&
            data.map((d, index) => {
              const end = at(max, index);
              return <Line key={d.label} x1={center} y1={center} x2={end.x} y2={end.y} stroke={colors.border} />;
            })}
          {series.map((s, index) => {
            const color = colors.chart[colorAt(index, s.color)];
            return (
              <Fragment key={s.label}>
                <Polygon
                  points={polygon((i) => data[i]?.values[index] ?? 0)}
                  fill={filled ? color : 'none'}
                  fillOpacity={0.6}
                  stroke={color}
                  strokeWidth={filled ? 1 : 2}
                  strokeLinejoin="round"
                />
                {showDots &&
                  data.map((d, i) => {
                    const point = at(d.values[index] ?? 0, i);
                    return <Circle key={d.label} cx={point.x} cy={point.y} r={4} fill={color} />;
                  })}
              </Fragment>
            );
          })}
        </Svg>
        {data.map((d, index) => {
          const point = polar(center, radius + 20, angle(index));
          return (
            <View key={d.label} style={{ position: 'absolute', width: 72 * scale, height: 36, left: point.x - 36 * scale, top: point.y - 18 }} className="items-center justify-center">
              {showValues && <ChartText>{d.values.map(formatValue).join(' / ')}</ChartText>}
              <ChartText className="text-muted-foreground">{d.label}</ChartText>
            </View>
          );
        })}
      </View>
      {showLegend && <ChartLegend items={series} />}
    </View>
  );
}
