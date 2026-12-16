import { AreaChart, BarChart, ChartCard, LineChart, PieChart, RadarChart, RadialChart } from '@vacuumlabs/mobile-ui';
import { useState } from 'react';

import { CompareScreen } from '../../lib/compare-screen';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const one = [186, 305, 237, 73, 209, 214].map((v, i) => ({ label: months[i] as string, values: [v] }));
const two = [
  [186, 80],
  [305, 200],
  [237, 120],
  [73, 190],
  [209, 130],
  [214, 140],
].map((values, i) => ({ label: months[i] as string, values }));
const series = [{ label: 'Item 1' }, { label: 'Item 2' }];
const parts = [275, 200, 187, 173, 90].map((value, i) => ({ label: `Item ${i + 1}`, value }));

/** Every chart from Figma, with the same made-up numbers. */
export default function CompareCharts() {
  const [active, setActive] = useState(0);
  const base = { accessibilityLabel: 'Visitors by month' };
  return (
    <CompareScreen>
      <ChartCard title="Title Text" description="This is a card description." footerText="Trending up by 5.2 %" footerDescription="January to June">
        <BarChart {...base} data={one} series={[{ label: 'Item 1' }]} showValues />
      </ChartCard>
      <BarChart {...base} data={two} series={series} showYAxis />
      <BarChart {...base} data={two} series={series} stacked activeIndex={1} />
      <BarChart {...base} data={one.map((d, i) => ({ ...d, values: [i % 2 ? -120 : 180] }))} series={[{ label: 'Item 1' }]} />
      <BarChart {...base} data={one} series={[{ label: 'Item 1' }]} orientation="horizontal" showValues labelsInside />
      <BarChart {...base} data={one.slice(0, 5)} series={[{ label: 'Item 1' }]} colorByItem orientation="horizontal" />
      <LineChart {...base} data={two} series={series} showDots />
      <LineChart {...base} data={one} series={[{ label: 'Item 1' }]} curve="step" showValues />
      <AreaChart {...base} data={two} series={series} gradient />
      <AreaChart {...base} data={two} series={series} stacked />
      <AreaChart {...base} data={two} series={series} stacked="expanded" curve="linear" formatValue={(v) => `${v}`} />
      <PieChart {...base} data={parts} labels="inside" />
      <PieChart {...base} data={parts} variant="donut" centerText="925" centerDescription="Visitors" activeIndex={active} onActiveIndexChange={setActive} />
      <PieChart {...base} data={parts} variant="donut" innerData={parts} />
      <PieChart {...base} data={parts} labels="outside" />
      <PieChart {...base} data={parts} variant="donut" centerText="925" centerDescription="Visitors" activeIndex={0} />
      <RadarChart {...base} data={two} series={series} showDots showValues />
      <RadarChart {...base} data={two} series={series} filled={false} grid="circle" gridFilled />
      <RadialChart {...base} data={parts} />
      <RadialChart {...base} data={parts} showLabels />
      <RadialChart {...base} data={parts} showGrid />
      <RadialChart {...base} data={parts.slice(0, 1)} max={400} thickness={24} centerText="200" centerDescription="Visitors" />
      <RadialChart {...base} data={parts.slice(0, 1)} max={400} centerText="200" centerDescription="Visitors" />
      <RadialChart {...base} data={parts.slice(0, 2)} stacked centerText="200" centerDescription="Visitors" />
    </CompareScreen>
  );
}
