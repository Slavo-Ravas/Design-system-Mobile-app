import { useWindowDimensions } from 'react-native';
import { useCSSVariable } from 'uniwind';

import { BAR_TEXT_LIMIT } from '../../lib/bar-text';

/** One of the five chart colors of the theme. */
export type ChartColor = 1 | 2 | 3 | 4 | 5;

export const FILL = { 1: 'bg-chart-1', 2: 'bg-chart-2', 3: 'bg-chart-3', 4: 'bg-chart-4', 5: 'bg-chart-5' } as const;

export const TEXT_COLOR = { 1: 'text-chart-1', 2: 'text-chart-2', 3: 'text-chart-3', 4: 'text-chart-4', 5: 'text-chart-5' } as const;

/** How much larger the text in charts is. Places reserved for numbers grow with it. */
export const useChartTextScale = () => Math.min(BAR_TEXT_LIMIT, Math.max(1, useWindowDimensions().fontScale));

/** The color of the n-th series, unless it has its own. */
export const colorAt = (index: number, own?: ChartColor) => own ?? (((index % 5) + 1) as ChartColor);

/** Token colors as values, because shapes drawn in SVG do not take classes. */
export function useChartColors() {
  const [c1, c2, c3, c4, c5, border, background, muted, label] = useCSSVariable([
    '--color-chart-1',
    '--color-chart-2',
    '--color-chart-3',
    '--color-chart-4',
    '--color-chart-5',
    '--color-border',
    '--color-background',
    '--color-muted',
    '--color-destructive-foreground',
  ]).map(String);
  return { chart: { 1: c1, 2: c2, 3: c3, 4: c4, 5: c5 }, border, background, muted, label };
}

export type ChartSeries = { label: string; color?: ChartColor };

/** One place on the axis with one value for each series. */
export type ChartPoint = { label: string; values: number[] };

/** One part of a whole, or one ring. */
export type ChartSlice = { label: string; value: number; color?: ChartColor };
