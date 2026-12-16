import { render, screen } from '@testing-library/react-native';

import { BarChart } from './bar-chart';
import { ChartTooltip } from './chart-parts';
import { linePath, niceScale, ringPath } from './geometry';
import { AreaChart, LineChart } from './line-chart';
import { PieChart } from './pie-chart';
import { RadarChart } from './radar-chart';
import { RadialChart } from './radial-chart';

// The theme is not loaded in tests, so shapes have no colors and say so.
beforeEach(() => void jest.spyOn(console, 'warn').mockImplementation(() => {}));

const name = { accessibilityLabel: 'Visitors' };
const series = [{ label: 'Desktop' }, { label: 'Mobile' }];
const data = [
  { label: 'Jan', values: [186, 80] },
  { label: 'Feb', values: [305, 200] },
  { label: 'Mar', values: [237, 120] },
];
const parts = [
  { label: 'Chrome', value: 186 },
  { label: 'Safari', value: 80 },
];

test('the axis has round numbers and contains zero', () => {
  expect(niceScale([73, 305]).ticks).toEqual([0, 100, 200, 300, 400]);
  expect(niceScale([-120, 180])).toMatchObject({ min: -200, max: 200 });
  expect(niceScale([0]).max).toBeGreaterThan(0);
});

test('paths have no broken numbers', () => {
  const points = [
    { x: 0, y: 5 },
    { x: 10, y: 5 },
    { x: 20, y: 0 },
  ];
  for (const curve of ['smooth', 'linear', 'step'] as const) expect(linePath(points, curve)).not.toMatch(/NaN|undefined/);
  expect(ringPath(50, 50, 0, 0, 360)).not.toMatch(/NaN/);
  expect(linePath([], 'linear')).toBe('');
});

test.each([
  ['BarChart', <BarChart key="a" {...name} data={data} series={series} />],
  ['horizontal BarChart', <BarChart key="b" {...name} orientation="horizontal" data={data} series={series} />],
  ['LineChart', <LineChart key="c" {...name} data={data} series={series} />],
  ['AreaChart', <AreaChart key="d" {...name} data={data} series={series} stacked />],
  ['RadarChart', <RadarChart key="e" {...name} data={data} series={series} />],
  ['PieChart', <PieChart key="f" {...name} data={parts} />],
  ['RadialChart', <RadialChart key="g" {...name} data={parts} />],
])('%s reads its name and values', async (_, chart) => {
  await render(chart);
  expect(screen.getByRole('img', { name: /^Visitors\. .*186/ })).toBeOnTheScreen();
});

test('the tooltip shows the total', async () => {
  await render(<ChartTooltip header="January" items={[{ label: 'Desktop', value: '186' }]} total={{ label: 'Total', value: '266' }} />);
  expect(screen.getByText('266')).toBeOnTheScreen();
});
