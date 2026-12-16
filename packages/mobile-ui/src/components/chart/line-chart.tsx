import { Fragment, useId } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Defs, Line, LinearGradient, Path, Stop } from 'react-native-svg';

import { ChartText } from './chart-parts';
import { colorAt, useChartColors, useChartTextScale } from './chart-theme';
import { areaPath, type Curve, linePath } from './geometry';
import { Plot, type PlotProps } from './plot';

export type LineChartProps = PlotProps & {
  curve?: Curve;
  showDots?: boolean;
  /** Each dot has its own color. Only for one series, where dots are different things. */
  colorByItem?: boolean;
  /** Writes the value above each dot. */
  showValues?: boolean;
};

/** Change over time. */
export function LineChart({ curve = 'smooth', showDots = false, colorByItem = false, showValues = false, ...plot }: LineChartProps) {
  const { data, series, formatValue = String } = plot;
  const colors = useChartColors();
  const scale = useChartTextScale();
  return (
    <Plot {...plot} domain={data.flatMap((d) => d.values)}>
      {({ width, height, x, y, selected }) => (
        <>
          <Svg width={width} height={height} style={{ overflow: 'visible' }}>
            {selected !== null && <Line x1={x(selected)} x2={x(selected)} y1={0} y2={height} stroke={colors.border} />}
            {series.map((s, index) => {
              const color = colorAt(index, s.color);
              const points = data.map((d, i) => ({ x: x(i), y: y(d.values[index] ?? 0) }));
              return (
                <Fragment key={s.label}>
                  <Path d={linePath(points, curve)} stroke={colors.chart[colorByItem ? 2 : color]} strokeWidth={2} strokeLinecap="round" fill="none" />
                  {points.map(
                    (point, i) =>
                      (showDots || showValues || colorByItem || selected === i) && (
                        <Circle key={i} cx={point.x} cy={point.y} r={colorByItem ? 5 : 3} fill={colors.chart[colorByItem ? colorAt(i) : color]} />
                      ),
                  )}
                </Fragment>
              );
            })}
          </Svg>
          {showValues &&
            data.map((d, i) =>
              d.values.map((value, index) => (
                <View key={`${d.label}-${index}`} pointerEvents="none" style={{ position: 'absolute', width: 48, left: x(i) - 24, top: y(value) - 5 - 16 * scale }}>
                  <ChartText className="text-center">{formatValue(value)}</ChartText>
                </View>
              )),
            )}
        </>
      )}
    </Plot>
  );
}

export type AreaChartProps = PlotProps & {
  curve?: Curve;
  /** Puts series on top of each other. `expanded` shows shares of 100 %. */
  stacked?: boolean | 'expanded';
  /** The fill fades out towards the bottom. */
  gradient?: boolean;
};

/** Change over time where the amount under the line matters. */
export function AreaChart({ curve = 'smooth', stacked = false, gradient = false, ...plot }: AreaChartProps) {
  const { data, series } = plot;
  const colors = useChartColors();
  const id = useId().replace(/\W/g, '');
  const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
  const shown = data.map(({ values }) => (stacked === 'expanded' ? values.map((v) => (v / (sum(values) || 1)) * 100) : values));
  // The first series is on the top, as in Figma.
  const base = (i: number, index: number) => (stacked ? sum((shown[i] ?? []).slice(index + 1)) : 0);
  const top = (i: number, index: number) => base(i, index) + (shown[i]?.[index] ?? 0);
  return (
    <Plot {...plot} domain={stacked === 'expanded' ? [0, 100] : shown.flatMap((_, i) => series.map((_s, index) => top(i, index)))}>
      {({ width, height, x, y, selected }) => (
        <Svg width={width} height={height}>
          <Defs>
            {series.map((s, index) => (
              <LinearGradient key={s.label} id={`${id}${index}`} x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={colors.chart[colorAt(index, s.color)]} stopOpacity={0.4} />
                <Stop offset="1" stopColor={colors.chart[colorAt(index, s.color)]} stopOpacity={0} />
              </LinearGradient>
            ))}
          </Defs>
          {series.map((s, index) => {
            const color = colors.chart[colorAt(index, s.color)];
            const upper = data.map((_, i) => ({ x: x(i), y: y(top(i, index)) }));
            const lower = data.map((_, i) => ({ x: x(i), y: y(base(i, index)) }));
            return (
              <Fragment key={s.label}>
                <Path d={areaPath(upper, lower, curve)} fill={gradient ? `url(#${id}${index})` : color} fillOpacity={gradient ? 1 : 0.4} />
                <Path d={linePath(upper, curve)} stroke={color} strokeWidth={1} fill="none" />
                {selected !== null && upper[selected] && <Circle cx={upper[selected].x} cy={upper[selected].y} r={3} fill={color} />}
              </Fragment>
            );
          })}
          {selected !== null && <Line x1={x(selected)} x2={x(selected)} y1={0} y2={height} stroke={colors.border} />}
        </Svg>
      )}
    </Plot>
  );
}
