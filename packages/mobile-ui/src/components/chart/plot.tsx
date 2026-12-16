import { type ReactNode, useState } from 'react';
import { Pressable, View } from 'react-native';

import { cn } from '../../lib/cn';
import { ChartLegend, ChartText, ChartTooltip } from './chart-parts';
import { type ChartPoint, type ChartSeries, useChartTextScale } from './chart-theme';
import { niceScale } from './geometry';

export type PlotProps = {
  data: ChartPoint[];
  /** One entry for each number in `values`. */
  series: ChartSeries[];
  /** What the chart shows. Screen readers read it together with all values. */
  accessibilityLabel: string;
  /** Height of the drawing in points, without labels and legend. */
  height?: number;
  showGrid?: boolean;
  showLegend?: boolean;
  /** Numbers on the left. */
  showYAxis?: boolean;
  /** Tapping a place shows its exact values. */
  showTooltip?: boolean;
  formatValue?: (value: number) => string;
  className?: string;
};

export type PlotArea = { width: number; height: number; band: number; x: (index: number) => number; y: (value: number) => number; selected: number | null };

const Y_AXIS = 36;
const TOOLTIP = 140;

/** Grid, axes, legend and tooltip shared by the bar, line and area charts. */
export function Plot({
  data,
  series,
  accessibilityLabel,
  height = 194,
  showGrid = true,
  showLegend = true,
  showYAxis = false,
  showTooltip = true,
  formatValue = String,
  className,
  domain,
  bands = false,
  showXAxis = true,
  children,
}: PlotProps & {
  /** Values the axis has to cover. */
  domain: number[];
  /** Bars stand in bands. Lines go from edge to edge. */
  bands?: boolean;
  /** Names under the chart. */
  showXAxis?: boolean;
  children: (area: PlotArea) => ReactNode;
}) {
  const [full, setFull] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const scale = useChartTextScale();
  const left = showYAxis ? Y_AXIS * scale : 0;
  const width = Math.max(0, full - left);
  const { min, max, ticks } = niceScale(domain);
  const y = (value: number) => height - ((value - min) / (max - min)) * height;
  const edge = 12;
  const band = bands ? width / data.length : (width - 2 * edge) / Math.max(1, data.length - 1);
  const x = (index: number) => (bands ? band * (index + 0.5) : edge + band * index);
  const point = selected === null ? undefined : data[selected];
  const summary = data.map((d) => `${d.label}: ${d.values.map((v, i) => (series.length > 1 ? `${series[i]?.label} ${formatValue(v)}` : formatValue(v))).join(', ')}`);

  return (
    <View className={cn('gap-2.5', className)}>
      <View
        accessible
        role="img"
        accessibilityLabel={`${accessibilityLabel}. ${summary.join('. ')}`}
        onLayout={(event) => setFull(event.nativeEvent.layout.width)}
      >
        {full > 0 && (
          <>
            <View style={{ height, marginLeft: left }}>
              {showGrid && ticks.map((tick) => <View key={tick} style={{ top: y(tick), left: bands ? 0 : edge, right: bands ? 0 : edge }} className="absolute h-px bg-border/80" />)}
              {showYAxis &&
                ticks.map((tick) => (
                  <View key={tick} style={{ top: y(tick) - 10, left: -left, width: left - 8 }} className="absolute h-5 justify-center">
                    <ChartText className="text-right text-muted-foreground">{formatValue(tick)}</ChartText>
                  </View>
                ))}
              {children({ width, height, band, x, y, selected })}
              {showTooltip &&
                data.map((d, index) => (
                  <Pressable
                    key={d.label}
                    accessible={false}
                    onPress={() => setSelected(selected === index ? null : index)}
                    style={{ position: 'absolute', top: 0, bottom: 0, width: band, left: x(index) - band / 2 }}
                  />
                ))}
              {point && selected !== null && (
                <View
                  pointerEvents="none"
                  style={{ position: 'absolute', top: 0, width: TOOLTIP, left: x(selected) + TOOLTIP + 12 < width ? x(selected) + 12 : Math.max(0, x(selected) - TOOLTIP - 12) }}
                >
                  <ChartTooltip header={point.label} items={series.map((s, i) => ({ ...s, value: formatValue(point.values[i] ?? 0) }))} />
                </View>
              )}
            </View>
            <View style={{ marginLeft: left }} className="mt-2.5 h-4">
              {showXAxis && data.map((d, index) => (
                <View key={d.label} style={{ position: 'absolute', width: Math.max(band, 24), left: x(index) - Math.max(band, 24) / 2 }}>
                  <ChartText className="text-center text-muted-foreground">{d.label}</ChartText>
                </View>
              ))}
            </View>
          </>
        )}
      </View>
      {showLegend && <ChartLegend items={series} />}
    </View>
  );
}
