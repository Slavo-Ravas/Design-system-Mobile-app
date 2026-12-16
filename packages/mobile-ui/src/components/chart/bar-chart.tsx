import { View } from 'react-native';

import { cn } from '../../lib/cn';
import { ChartLegend, ChartText } from './chart-parts';
import { colorAt, FILL, TEXT_COLOR, useChartTextScale } from './chart-theme';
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

/** Comparison of amounts. With one series, values below zero get the second color and names move to the ends of the bars. */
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
  const negative = series.length === 1 && domain.some((value) => value < 0);
  const endText = (showValues && !stacked) || negative;
  return (
    <Plot
      {...plot}
      bands
      showXAxis={!negative || showValues}
      showLegend={plot.showLegend ?? !colorByItem}
      // A little room, so the text at the end of the longest bar fits.
      domain={endText ? [...domain, Math.max(...domain) * 1.15, Math.min(0, ...domain) * 1.15] : domain}
    >
      {({ band, x, y, selected }) =>
        data.map((d, item) => {
          const group = Math.min(band * 0.8125, 80 * (stacked ? 1 : series.length));
          const gap = stacked ? 0 : 4;
          const width = stacked ? group : (group - gap * (series.length - 1)) / series.length;
          return d.values.map((value, index) => {
            const from = stacked ? sum(d.values.slice(0, index)) : 0;
            const top = y(Math.max(from, from + value));
            const height = Math.abs(y(from) - y(from + value));
            const color = barColor({ series, colorByItem, value, item, index });
            const active = item === activeIndex || item === selected;
            const last = index === d.values.length - 1;
            const left = x(item) - group / 2 + (stacked ? 0 : index * (width + gap));
            return (
              <View key={`${d.label}-${index}`} pointerEvents="none">
                <View
                  style={{ position: 'absolute', top, height, width, left }}
                  className={cn(
                    FILL[color],
                    stacked ? cn(last && 'rounded-t-md', index === 0 && 'rounded-b-md') : series.length > 1 ? 'rounded' : !negative && 'rounded-md',
                    active && 'opacity-80',
                  )}
                />
                {active && <View style={{ position: 'absolute', top, height, width, left }} className={cn('rounded-md border border-dashed', BORDER[color])} />}
                {endText && (
                  <View style={{ position: 'absolute', width: 64, left: left + width / 2 - 32, top: value < 0 ? top + height + 2 : top - 6 - 16 * scale }}>
                    <ChartText className={cn('text-center', negative && TEXT_COLOR[color])}>{showValues ? formatValue(value) : d.label}</ChartText>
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
  showGrid = true,
  formatValue = String,
  className,
}: BarChartProps) {
  const domain = data.flatMap((d) => (stacked ? [sum(d.values)] : d.values));
  // A little room, so the number after the longest bar fits.
  const { max, ticks } = niceScale(showValues ? [...domain, Math.max(...domain) * 1.15] : domain);
  const share = (value: number) => `${(Math.max(0, value) / max) * 100}%` as const;
  const grouped = series.length > 1 && !stacked;
  const row = { height: grouped ? series.length * 20 - 4 : 32 };
  return (
    <View className={cn('gap-9', className)}>
      <View
        accessible
        role="img"
        accessibilityLabel={`${accessibilityLabel}. ${data.map((d) => `${d.label}: ${d.values.map(formatValue).join(', ')}`).join('. ')}`}
        className="flex-row gap-4"
      >
        {!labelsInside && (
          <View className="max-w-24 items-end gap-3 py-1.5">
            {data.map((d) => (
              <View key={d.label} style={row} className="justify-center">
                <ChartText className="text-muted-foreground">{d.label}</ChartText>
              </View>
            ))}
          </View>
        )}
        <View className="flex-1 gap-3 py-1.5">
          {showGrid && ticks.filter((tick) => tick >= 0).map((tick) => <View key={tick} style={{ left: share(tick) }} className="absolute inset-y-0 w-px bg-border/80" />)}
          {data.map((d, item) => (
            <View key={d.label} style={row} className={stacked ? 'flex-row' : 'gap-1'}>
              {d.values.map((value, index) => {
                const color = barColor({ series, colorByItem, value, item, index });
                const shape = cn(
                  grouped ? 'h-4 rounded' : 'h-8',
                  !grouped && !stacked && 'rounded-md',
                  stacked && index === 0 && 'rounded-l-md',
                  stacked && index === d.values.length - 1 && 'rounded-r-md',
                );
                const active = item === activeIndex;
                return (
                  <View key={index} style={stacked ? { width: share(value) } : undefined} className="flex-row items-center gap-2">
                    <View style={{ width: stacked ? '100%' : share(value) }} className="justify-center">
                      <View className={cn(shape, FILL[color], active && 'opacity-80')} />
                      {active && <View className={cn('absolute inset-0 rounded-md border border-dashed', BORDER[color])} />}
                      {labelsInside && index === 0 && <ChartText className="absolute inset-x-0 px-2 text-destructive-foreground">{d.label}</ChartText>}
                    </View>
                    {showValues && !stacked && <ChartText>{formatValue(value)}</ChartText>}
                  </View>
                );
              })}
            </View>
          ))}
        </View>
      </View>
      {showLegend && !colorByItem && <ChartLegend items={series} />}
    </View>
  );
}
