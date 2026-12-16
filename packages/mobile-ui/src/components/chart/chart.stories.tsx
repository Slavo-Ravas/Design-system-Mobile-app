import type { Meta, StoryObj } from '@storybook/react-native';
import { TrendingUp } from 'lucide-react-native';
import { useState } from 'react';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { BarChart } from './bar-chart';
import { ChartCard, ChartTooltip } from './chart-parts';
import { AreaChart, LineChart } from './line-chart';
import { PieChart } from './pie-chart';
import { RadarChart } from './radar-chart';
import { RadialChart } from './radial-chart';

export default { title: 'Components/Chart', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

const name = { accessibilityLabel: 'Visitors by month' };
const series = [{ label: 'Desktop' }, { label: 'Mobile' }];
const data = [
  { label: 'Jan', values: [186, 80] },
  { label: 'Feb', values: [305, 200] },
  { label: 'Mar', values: [237, 120] },
  { label: 'Apr', values: [73, 190] },
  { label: 'May', values: [209, 130] },
];
const one = data.map((d) => ({ label: d.label, values: d.values.slice(0, 1) }));
const parts = [275, 200, 187, 173].map((value, index) => ({ label: `Item ${index + 1}`, value }));

export const Bar: Story = {
  render: () => (
    <View className="gap-8">
      <BarChart {...name} data={one} series={series.slice(0, 1)} showValues />
      <BarChart {...name} data={data} series={series} showYAxis />
      <BarChart {...name} data={data} series={series} stacked activeIndex={1} />
    </View>
  ),
};

export const BarNegative: Story = {
  render: () => <BarChart {...name} data={one.map((d, index) => ({ ...d, values: [index % 2 ? -120 : 180] }))} series={series.slice(0, 1)} />,
};

export const BarHorizontal: Story = {
  render: () => (
    <View className="gap-8">
      <BarChart {...name} data={one} series={series.slice(0, 1)} orientation="horizontal" colorByItem />
      <BarChart {...name} data={one} series={series.slice(0, 1)} orientation="horizontal" showValues labelsInside />
    </View>
  ),
};

export const Line: Story = {
  render: () => (
    <View className="gap-8">
      <LineChart {...name} data={data} series={series} showDots />
      <LineChart {...name} data={one} series={series.slice(0, 1)} curve="step" showValues />
      <LineChart {...name} data={one} series={series.slice(0, 1)} curve="linear" colorByItem />
    </View>
  ),
};

export const Area: Story = {
  render: () => (
    <View className="gap-8">
      <AreaChart {...name} data={data} series={series} gradient />
      <AreaChart {...name} data={data} series={series} stacked />
      <AreaChart {...name} data={data} series={series} stacked="expanded" />
    </View>
  ),
};

export const Pie: Story = {
  render: () => (
    <View className="gap-8">
      <PieChart {...name} data={parts} labels="inside" />
      <PieChart {...name} data={parts} labels="outside" />
      <PieChart {...name} data={parts} variant="donut" innerData={parts} />
    </View>
  ),
};

export const InteractiveDonut: Story = {
  render: function Render() {
    const [active, setActive] = useState(0);
    return (
      <PieChart
        {...name}
        data={parts}
        variant="donut"
        centerText={String(parts[active]?.value)}
        centerDescription="Visitors"
        activeIndex={active}
        onActiveIndexChange={setActive}
      />
    );
  },
};

export const Radar: Story = {
  render: () => (
    <View className="gap-8">
      <RadarChart {...name} data={data} series={series} showDots showValues />
      <RadarChart {...name} data={data} series={series} filled={false} grid="circle" gridFilled />
      <RadarChart {...name} data={data} series={series} grid="none" />
    </View>
  ),
};

export const Radial: Story = {
  render: () => (
    <View className="gap-8">
      <RadialChart {...name} data={parts} />
      <RadialChart {...name} data={parts} showLabels showLegend={false} />
      <RadialChart {...name} data={parts} showGrid />
      <RadialChart {...name} data={parts.slice(0, 1)} max={400} centerText="275" centerDescription="Visitors" />
      <RadialChart {...name} data={parts.slice(0, 2)} stacked centerText="475" />
    </View>
  ),
};

export const Card: Story = {
  render: () => (
    <ChartCard title="Visitors" description="January to May" footerText="Up by 5.2 % this month" footerIcon={TrendingUp}>
      <BarChart {...name} data={one} series={series.slice(0, 1)} />
    </ChartCard>
  ),
};

export const Tooltip: Story = {
  render: () => (
    <ChartTooltip
      header="January"
      items={[
        { label: 'Desktop', value: '186' },
        { label: 'Mobile', value: '80' },
      ]}
      total={{ label: 'Total', value: '266' }}
    />
  ),
};
