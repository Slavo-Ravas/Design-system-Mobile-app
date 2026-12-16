import { View } from 'react-native';

import { cn } from '../../lib/cn';
import { ChartLegend, ChartText } from './chart-parts';
import { colorAt, FILL, useChartTextScale } from './chart-theme';
import { niceScale } from './geometry';
import { Plot, type PlotProps } from './plot';

const BORDER = { 1: 'border-chart-1', 2: 'border-chart-2', 3: 'border-chart-3', 4: 'border-chart-4', 5: 'border-chart-5' } as const;

export type BarChartProps = PlotProps & {
  /** `horizontal` suits long names and more than about seven items. */
  orientation?: 'vertical' | 'horizontal';
  /** Puts series on top of each other instead of side by side. */
  stacked?: boolean;
  /** Each bar has its own color. Only for one series. */
  colorByItem?: boolean;
  /** Writes the value at the end of each bar. */
  showValues?: boolean;
  /** Horizontal only: the name stands inside the bar. */
  labelsInside?: boolean;
  /** Bar to point out. A tapped bar is pointed out too. */
  activeIndex?: number;
};

/** Comparison of amounts. With one series, values below zero get the second color. */
export function BarChart(props: BarChartProps) {
  return props.orientation === 'horizontal' ? <HorizontalBars {...props} /> : <VerticalBars {...props} />;
}

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

function barColor({ series, colorByItem, value, item, index }: Pick<BarChartProps, 'series' | 'colorByItem'> & { value: number; item: number; index: number }) {
  if (colorByItem) return colorAt(item);
  if (series.length === 1 && value < 0) return 2;
  return colorAt(index, series[index]?.color);
}

function VerticalBars({ stacked = false, colorByItem, showValues = false, activeIndex, orientation: _o, labelsInside: _l, ...plot }: BarChartProps) {
  const { data, series, formatValue = String } = plot;
  const scale = useChartTextScale();
  const domain = data.flatMap((d) => (stacked ? [sum(d.values)] : d.values));
  return (
    // A little room above, so the number over the tallest bar fits.
    <Plot {...plot} bands showLegend={plot.showLegend ?? !colorByItem} domain={showValues ? [...domain, Math.max(...domain) * 1.1] : domain}>
      {({ band, x, y, selected }) =>
        data.map((d, item) => {
          const group = Math.min(band * 0.8, stacked || series.length === 1 ? 48 : 96);
          const width = stacked ? group : group / series.length;
          return d.values.map((value, index) => {
            const from = stacked ? sum(d.values.slice(0, index)) : 0;
            const top = y(Math.max(from, from + value));
            const height = Math.abs(y(from) - y(from + value));
            const color = barColor({ series, colorByItem, value, item, index });
            const active = item === activeIndex || item === selected;
            const last = index === d.values.length - 1;
            return (
              <View key={`${d.label}-${index}`} pointerEvents="none">
                <View
                  style={{ position: 'absolute', top, height, width: width - (stacked || series.length === 1 ? 0 : 2), left: x(item) - group / 2 + (stacked ? 0 : index * width) }}
                  className={cn(
                    FILL[color],
                    stacked ? cn(last && 'rounded-t-md', index === 0 && 'rounded-b-md') : series.length > 1 ? 'rounded' : 'rounded-md',
                    active && cn('border opacity-80', BORDER[color]),
                  )}
                />
                {showValues && !stacked && (
                  <View style={{ position: 'absolute', width: 48, left: x(item) - group / 2 + (index + 0.5) * width - 24, top: value < 0 ? top + height + 2 : top - 18 * scale }}>
                    <ChartText className="text-center">{formatValue(value)}</ChartText>
                  </View>
                )}
              </View>
            );
          });
        })
      }
    </Plot>
  );
}

function HorizontalBars({
  data,
  series,
  accessibilityLabel,
  showLegend = true,
  showValues = false,
  labelsInside = false,
  stacked = false,
  colorByItem = false,
  activeIndex,
  formatValue = String,
  className,
}: BarChartProps) {
  const { max } = niceScale(data.flatMap((d) => (stacked ? [sum(d.values)] : d.values)));
  const share = (value: number) => `${(Math.max(0, value) / max) * 100}%` as const;
  return (
    <View className={cn('gap-4', className)}>
      <View
        accessible
        role="img"
        accessibilityLabel={`${accessibilityLabel}. ${data.map((d) => `${d.label}: ${d.values.map(formatValue).join(', ')}`).join('. ')}`}
        className="gap-2"
      >
        {data.map((d, item) => (
          <View key={d.label} className="flex-row items-center gap-2">
            {!labelsInside && <ChartText className="w-16 text-muted-foreground">{d.label}</ChartText>}
            <View className={cn('flex-1 gap-0.5', stacked && 'flex-row gap-0')}>
              {d.values.map((value, index) => {
                const color = barColor({ series, colorByItem, value, item, index });
                return (
                  <View key={index} style={stacked ? { width: share(value) } : undefined} className="flex-row items-center gap-2">
                    <View
                      style={stacked ? { width: '100%' } : { width: share(value * (showValues ? 0.85 : 1)) }}
                      className={cn(
                        'justify-center',
                        series.length > 1 && !stacked ? 'h-4 rounded' : 'h-8 rounded-md',
                        stacked && 'rounded-none',
                        stacked && index === 0 && 'rounded-l-md',
                        stacked && index === d.values.length - 1 && 'rounded-r-md',
                        FILL[color],
                        item === activeIndex && cn('border opacity-80', BORDER[color]),
                      )}
                    >
                      {labelsInside && index === 0 && <ChartText className="px-2 text-destructive-foreground">{d.label}</ChartText>}
                    </View>
                    {showValues && !stacked && <ChartText>{formatValue(value)}</ChartText>}
                  </View>
                );
              })}
            </View>
          </View>
        ))}
      </View>
      {showLegend && !colorByItem && <ChartLegend items={series} />}
    </View>
  );
}
