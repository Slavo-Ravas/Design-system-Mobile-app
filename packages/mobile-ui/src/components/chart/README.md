# Charts

`BarChart`, `LineChart`, `AreaChart`, `PieChart` (also donut), `RadarChart`, `RadialChart`, and `ChartCard`, `ChartLegend`, `ChartTooltip` around them.

**Use it for** numbers where the shape says more than the figures.
**Do not use it for** one or two numbers (write them) or exact values people compare (Table).

```tsx
<ChartCard title="Visitors" footerText="Up by 5.2 % this month">
  <BarChart
    accessibilityLabel="Visitors by month"
    data={[{ label: 'Jan', values: [186, 80] }, { label: 'Feb', values: [305, 200] }]}
    series={[{ label: 'Desktop' }, { label: 'Mobile' }]}
  />
</ChartCard>
```

| What you show | Chart |
|---|---|
| Comparing things | `BarChart`, with long names `orientation="horizontal"` |
| Change over time | `LineChart` |
| Change over time and the total | `AreaChart stacked` |
| Parts of a whole, at most five | `PieChart` |
| One value out of a maximum | `RadialChart max` with `centerText` |
| Several qualities of the same thing | `RadarChart` |

`accessibilityLabel` is required. Screen readers read it with all values as one item.

Tapping a bar, line or area chart shows exact values. Colors come from the tokens `chart-1` to `chart-5`. Do not rely on color alone: keep the legend or the labels.

A filled `RadarChart` draws the second series solid, as in Figma. If it could cover the first one, use `filled={false}`.

Text inside the drawings stops growing at 150 %, or it would overlap. At most six labels fit under a chart on a phone.
