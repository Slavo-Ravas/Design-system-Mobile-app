import { useId } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Defs, Line, Path, Text as SvgText, TextPath } from 'react-native-svg';

import { cn } from '../../lib/cn';
import { Text } from '../text/text';
import { ChartLegend, ChartText } from './chart-parts';
import { type ChartSlice, colorAt, useChartColors } from './chart-theme';
import { arcPath, polar, ringPath, sector } from './geometry';
import { CenterText } from './pie-chart';

export type RadialChartProps = {
  /** One ring for each item from the middle out, up to five. With `stacked` they share one half ring. */
  data: ChartSlice[];
  /** What the chart shows. Screen readers read it together with all values. */
  accessibilityLabel: string;
  /** Value of a full ring. By default the highest value. */
  max?: number;
  stacked?: boolean;
  /** The gray rest of each ring. */
  showTrack?: boolean;
  showGrid?: boolean;
  /** Writes names into the rings, which then start at the bottom. They do not grow with the system text, so keep the legend. */
  showLabels?: boolean;
  centerText?: string;
  centerDescription?: string;
  /** Thickness of the value in points. A single ring thicker than 12 stands out over a thinner gray one. */
  thickness?: number;
  showLegend?: boolean;
  size?: number;
  formatValue?: (value: number) => string;
  className?: string;
};

const GAP = 4;
const TRACK = 12;
const CORNER = 5;
const SPOKES = 14;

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
  thickness = stacked ? 20 : 12,
  showLegend = data.length > 1,
  size: ownSize,
  formatValue = String,
  className,
}: RadialChartProps) {
  const colors = useChartColors();
  const id = useId().replace(/\W/g, '');
  const single = data.length === 1 && !stacked;
  const track = single ? Math.min(thickness, TRACK) : thickness;
  const size = ownSize ?? (stacked ? 180 : single ? 160 + thickness : 200);
  const center = size / 2;
  // With a grid the lines reach a little further than the rings.
  const rim = showGrid ? center - 8 : center;
  const ring = showGrid ? thickness - 1 : thickness;
  const gap = showGrid ? GAP - 1 : GAP;
  const outerOf = (index: number) => rim - (data.length - 1 - index) * (ring + gap);
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1;
  const height = stacked ? center + 6 : size;
  /** Where the part of a half circle starts and, for the next index, where it ends. */
  const angleOf = (index: number) => -90 + (data.slice(0, index).reduce((sum, d) => sum + d.value, 0) / total) * 180;

  return (
    <View className={cn('items-center gap-6', className)}>
      <View
        accessible
        role="img"
        accessibilityLabel={`${accessibilityLabel}. ${data.map((d) => `${d.label}: ${formatValue(d.value)}`).join('. ')}`}
        style={{ width: size, height }}
      >
        <Svg width={size} height={height}>
          {showGrid &&
            Array.from({ length: SPOKES }, (_, i) => {
              const a = polar(center, outerOf(0) - ring / 2, 90 + (i * 360) / SPOKES);
              const b = polar(center, center, 90 + (i * 360) / SPOKES);
              return <Line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={colors.border} />;
            })}
          {data.map((item, index) => {
            const fill = colors.chart[colorAt(index, item.color)];
            if (stacked) {
              // The corners come from a thick round outline, so the shape itself is smaller by the corner.
              const inset = (CORNER / (center - thickness / 2)) * (180 / Math.PI);
              const part = ringPath(center, center - CORNER, center - thickness + CORNER, angleOf(index) + inset, Math.max(angleOf(index) + inset, angleOf(index + 1) - inset));
              return <Path key={item.label} d={part} fill={fill} stroke={fill} strokeWidth={2 * CORNER} strokeLinejoin="round" />;
            }
            const outer = outerOf(index);
            const middle = outer - ring / 2;
            const share = Math.min(1, item.value / max);
            // Round ends stick out by half of the thickness.
            const cap = single && thickness <= TRACK && share < 1 ? Math.min(share / 2, ring / 2 / (2 * Math.PI * middle)) : 0;
            const { start, end } = sector(cap, share - cap, showLabels ? 180 : 90);
            return [
              showTrack && !showGrid && <Circle key={`${item.label}-track`} cx={center} cy={center} r={middle} strokeWidth={track} stroke={colors.muted} fill="none" />,
              showGrid && <Circle key={`${item.label}-grid`} cx={center} cy={center} r={middle} stroke={colors.border} fill="none" />,
              cap ? (
                <Path key={item.label} d={arcPath(center, middle, end, start)} stroke={fill} strokeWidth={ring} strokeLinecap="round" fill="none" />
              ) : (
                <Path key={item.label} d={ringPath(center, outer, outer - ring, start, end)} fill={fill} />
              ),
            ];
          })}
          {showLabels && !stacked && (
            <>
              <Defs>
                {data.map((item, index) => (
                  <Path key={item.label} id={`${id}${index}`} d={arcPath(center, outerOf(index) - ring / 2 + 4, 180, 1)} />
                ))}
              </Defs>
              {data.map((item, index) => (
                <SvgText key={item.label} fill={colors.label} fontSize={11} fontFamily="Geist_400Regular">
                  <TextPath href={`#${id}${index}`} startOffset={1}>
                    {item.label}
                  </TextPath>
                </SvgText>
              ))}
            </>
          )}
        </Svg>
        {centerText &&
          (stacked ? (
            <View pointerEvents="none" className="absolute inset-x-0 bottom-0 items-center">
              <Text numberOfLines={1} maxFontSizeMultiplier={1.5} className="font-sans-bold text-2xl">
                {centerText}
              </Text>
              {centerDescription && <ChartText className="text-muted-foreground">{centerDescription}</ChartText>}
            </View>
          ) : (
            <CenterText large text={centerText} description={centerDescription} />
          ))}
      </View>
      {showLegend && <ChartLegend items={data} />}
    </View>
  );
}
