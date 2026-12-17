---
name: Charts
import: "import { BarChart, LineChart, AreaChart, PieChart, RadarChart, RadialChart, ChartCard, ChartLegend, ChartTooltip } from '@vacuumlabs/mobile-ui'"
group: Charts
figma-node: "449:7503"
aliases: graph, plot, bar, line, area, pie, donut, radar, gauge, statistics
family: true
spec-version: 3
---

# Charts

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
Numbers where the shape says more than the figures.

## When to use
- Comparing things → `BarChart`, with long names `orientation="horizontal"`.
- Change over time → `LineChart`.
- Change over time and the total → `AreaChart` with `stacked`.
- Parts of a whole, at most five → `PieChart`.
- One value out of a maximum → `RadialChart` with `max` and `centerText`.
- Several qualities of the same thing → `RadarChart`.

## When NOT to use
- One or two numbers → write them with `Text`.
- Exact values people compare → `Table`.
- How much of a task is done → `Progress`.

## Anatomy
`ChartCard` with a title, one chart with its legend, and the conclusion in words under it.

## Variants & props
Each chart has its own props. `data` and `series` have these shapes:
- For bar, line, area and radar charts `data` is a list of `{ label, values }`, with one number in `values` for each of `series`, and `series` a list of `{ label, color? }`.
- For pie and radial charts `data` is a list of `{ label, value, color? }`.
- `color` is a number from 1 to 5, the tokens `chart-1` to `chart-5`. Without it the colors go in order.

Do NOT use: `x`, `xKey`, `config`, `colors`, `"#ff0000"` — they don't exist.

`BarChart`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `data` | `ChartPoint[]` | required | none | One place on the axis for each entry |
| `series` | `ChartSeries[]` | required | none | One entry for each number in `values`. |
| `accessibilityLabel` | `string` | required | none | What the chart shows. Screen readers read it together with all values. |
| `height` | `number` | `194` | none | Height of the drawing in points, without labels and legend |
| `showGrid` | `boolean` | `true` | Show Grid | |
| `showLegend` | `boolean` | `true`, `false` with `colorByItem` | Show Legend | |
| `showYAxis` | `boolean` | none | none | Numbers on the left. |
| `showTooltip` | `boolean` | `true` | none | Tapping a place shows its exact values |
| `formatValue` | `(value: number) => string` | none | none | |
| `orientation` | `'vertical' \| 'horizontal'` | none | Type=horizontal | `horizontal` suits long names and more than about seven items. |
| `stacked` | `boolean` | none | Type=stacked | Puts series on top of each other instead of side by side. |
| `colorByItem` | `boolean` | none | Type=mixed | Each bar has its own color. Only for one series. |
| `showValues` | `boolean` | none | Type=label | Writes the value at the end of each bar. |
| `labelsInside` | `boolean` | none | Type=custom-label | Horizontal only: the name stands inside the bar. |
| `activeIndex` | `number` | none | Type=active | Bar to point out. A tapped bar is pointed out too. |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of orientation: vertical, horizontal.

| Value | Meaning | Figma value |
|---|---|---|
| `vertical` | Columns. Up to about seven items. | none |
| `horizontal` | Rows, for long names and more items. | `horizontal`, `custom-label`, `mixed` |

Allowed values of Figma Type: basic, multiple, label, stacked, negative, active, horizontal, custom-label, mixed.

| Figma value | In code |
|---|---|
| `basic` | One entry in `series`. |
| `multiple` | More entries in `series`. |
| `label` | `showValues`. |
| `stacked` | `stacked`. |
| `negative` | Numbers below zero in `data`. |
| `active` | `activeIndex`. |
| `horizontal` | `orientation="horizontal"`. |
| `custom-label` | `orientation="horizontal"` with `showValues` and `labelsInside`. |
| `mixed` | `orientation="horizontal"` with `colorByItem`. |

`LineChart`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `data` | `ChartPoint[]` | required | none | One place on the axis for each entry |
| `series` | `ChartSeries[]` | required | none | One entry for each number in `values`. |
| `accessibilityLabel` | `string` | required | none | What the chart shows. Screen readers read it together with all values. |
| `height` | `number` | `194` | none | Height of the drawing in points, without labels and legend. |
| `showGrid` | `boolean` | `true` | Show Grid | |
| `showLegend` | `boolean` | `true` | Show Legend | |
| `showYAxis` | `boolean` | none | none | Numbers on the left. |
| `showTooltip` | `boolean` | `true` | none | Tapping a place shows its exact values. |
| `formatValue` | `(value: number) => string` | none | none | |
| `curve` | `'smooth' \| 'linear' \| 'step'` | `'smooth'` | Type=linear, step | |
| `showDots` | `boolean` | `false` | Type=dots | |
| `colorByItem` | `boolean` | `false` | Type=dots-colors | Each dot has its own color. Only for one series, where dots are different things. |
| `showValues` | `boolean` | `false` | Type=label | Writes the value above each dot. |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of curve: smooth, linear, step.

| Value | Meaning | Figma value |
|---|---|---|
| `smooth` | Rounded, the default. | none |
| `linear` | Straight lines between the values. | `linear` |
| `step` | Steps, for values that change at once, such as a price. | `step` |

Allowed values of Figma Type: basic, linear, step, multiple, dots, dots-colors, label.

| Figma value | In code |
|---|---|
| `basic` | One entry in `series`. |
| `linear` | `curve="linear"`. |
| `step` | `curve="step"`. |
| `multiple` | More entries in `series`. |
| `dots` | `showDots`. |
| `dots-colors` | `colorByItem`. |
| `label` | `showValues`. |

`AreaChart`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `data` | `ChartPoint[]` | required | none | One place on the axis for each entry |
| `series` | `ChartSeries[]` | required | none | One entry for each number in `values`. |
| `accessibilityLabel` | `string` | required | none | What the chart shows. Screen readers read it together with all values. |
| `height` | `number` | `194` | none | Height of the drawing in points, without labels and legend. |
| `showGrid` | `boolean` | `true` | Show Grid | |
| `showLegend` | `boolean` | `true` | Show Legend | |
| `showYAxis` | `boolean` | none | none | Numbers on the left. |
| `showTooltip` | `boolean` | `true` | none | Tapping a place shows its exact values. |
| `formatValue` | `(value: number) => string` | none | none | |
| `curve` | `'smooth' \| 'linear' \| 'step'` | `'smooth'` | Type=linear, step | |
| `stacked` | `boolean \| 'expanded'` | `false` | Type=stacked | Puts series on top of each other. `expanded` shows shares of 100 %. |
| `gradient` | `boolean` | `false` | Gradient | The fill fades out towards the bottom. |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of curve: smooth, linear, step.

| Value | Meaning | Figma value |
|---|---|---|
| `smooth` | Rounded, the default. | none |
| `linear` | Straight lines between the values. | `linear` |
| `step` | Steps. | `step` |

Allowed values of stacked: expanded.

| Value | Meaning | Figma value |
|---|---|---|
| `expanded` | Shares of 100 %. `stacked` alone puts the series on top of each other. | `stacked-expanded` |

Allowed values of Figma Type: basic, linear, step, stacked, stacked-expanded.

| Figma value | In code |
|---|---|
| `basic` | One entry in `series`. |
| `linear` | `curve="linear"`. |
| `step` | `curve="step"`. |
| `stacked` | `stacked`. |
| `stacked-expanded` | `stacked="expanded"`. |

Allowed values of Figma Gradient: false, true.

| Figma value | In code |
|---|---|
| `false` | No prop. |
| `true` | The `gradient` prop. |

`PieChart`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `data` | `ChartSlice[]` | required | none | Two to five slices |
| `accessibilityLabel` | `string` | required | none | What the chart shows. Screen readers read it together with all values. |
| `variant` | `'pie' \| 'donut'` | `'pie'` | Two components: Full, Donut | |
| `innerData` | `ChartSlice[]` | none | Type=stacked | A second pie inside the donut, such as last year. |
| `labels` | `'none' \| 'inside' \| 'outside'` | `'none'` | Type=label | `inside` writes names into the slices, `outside` adds values around them. A donut has only the values. |
| `centerText` | `string` | none | Show Text + Donut Text | Donut only. |
| `centerDescription` | `string` | none | Description Text | Donut only |
| `activeIndex` | `number` | none | Type=active | Slice to point out. |
| `onActiveIndexChange` | `(index: number) => void` | none | none | Slices react to a tap. Offer the same choice in another way too, such as with a Select |
| `showLegend` | `boolean` | `true` | Show Legend | |
| `size` | `number` | none | none | Width and height in points. By default the size from Figma. |
| `formatValue` | `(value: number) => string` | `String` | none | How a value is written |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of variant: pie, donut.

| Value | Meaning | Figma value |
|---|---|---|
| `pie` | A full circle. | none |
| `donut` | With a hole, where `centerText` fits. | `stacked`, `active` |

Allowed values of labels: none, inside, outside.

| Value | Meaning | Figma value |
|---|---|---|
| `none` | Only the legend. | none |
| `inside` | Names in the slices. | none |
| `outside` | Names in the slices and values around them. A donut has only the values. | `label` |

Allowed values of Figma Type: basic, label, stacked, active.

| Figma value | In code |
|---|---|
| `basic` | No prop. |
| `label` | `labels="outside"`. |
| `stacked` | `variant="donut"` with `innerData`. |
| `active` | `variant="donut"` with `activeIndex`. |

`RadarChart`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `data` | `ChartPoint[]` | required | none | Three to eight qualities, each with one value for each series. |
| `series` | `ChartSeries[]` | required | none | |
| `accessibilityLabel` | `string` | required | none | What the chart shows. Screen readers read it together with all values. |
| `grid` | `'polygon' \| 'circle' \| 'none'` | `'polygon'` | Show Grid | |
| `gridFilled` | `boolean` | `false` | Type=grid-filled | Tints the grid with the first color. |
| `showScale` | `boolean` | `true` | Show Radius Axis | Numbers of the grid between the first two qualities. |
| `showAxes` | `boolean` | `true` | Type=no-lines | Lines from the middle to each quality. |
| `filled` | `boolean` | `true` | Type=lines-only | Without a fill only the outline is drawn. Use it whenever one series could cover another. |
| `showDots` | `boolean` | `false` | Type=dots | |
| `showValues` | `boolean` | `false` | none | Writes the values next to the names. |
| `showLegend` | `boolean` | `true` | Show Legend | |
| `size` | `number` | `260` | none | Width and height in points |
| `formatValue` | `(value: number) => string` | `String` | none | How a value is written |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of grid: polygon, circle, none.

| Value | Meaning | Figma value |
|---|---|---|
| `polygon` | Straight lines, the default. | none |
| `circle` | Circles. | `grid-circle`, `no-lines`, `grid-circle-filled` |
| `none` | No grid. | none |

Allowed values of Figma Type: basic, dots, multiple, lines-only, grid-custom, grid-filled, grid-circle, no-lines, grid-circle-filled.

| Figma value | In code |
|---|---|
| `basic` | One entry in `series`. |
| `dots` | `showDots`. |
| `multiple` | More entries in `series`. |
| `lines-only` | `filled={false}`. |
| `grid-custom` | Only the outer line of the grid. Not built, the nearest is `showAxes={false}`. |
| `grid-filled` | `gridFilled`. |
| `grid-circle` | `grid="circle"` with `showDots`. |
| `no-lines` | `grid="circle"` with `showAxes={false}` and `showDots`. |
| `grid-circle-filled` | `grid="circle"` with `gridFilled`. |

`RadialChart`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `data` | `ChartSlice[]` | required | none | One ring for each item from the middle out, up to five. With `stacked` they share one half ring. |
| `accessibilityLabel` | `string` | required | none | What the chart shows. Screen readers read it together with all values. |
| `max` | `number` | the highest value | none | Value of a full ring. By default the highest value. |
| `stacked` | `boolean` | `false` | Type=stacked | |
| `showTrack` | `boolean` | `true` | none | The gray rest of each ring. |
| `showGrid` | `boolean` | `false` | Type=grid | |
| `showLabels` | `boolean` | `false` | Type=label | Writes names into the rings, which then start at the bottom. They do not grow with the system text, so keep the legend. |
| `centerText` | `string` | none | Type=text | |
| `centerDescription` | `string` | none | none | |
| `thickness` | `number` | `12`, with `stacked` 20 | Type=shape | Thickness of the value in points. A single ring thicker than 12 stands out over a thinner gray one. |
| `showLegend` | `boolean` | `true` for more items | none | |
| `size` | `number` | none | none | Width in points. By default the size from Figma |
| `formatValue` | `(value: number) => string` | `String` | none | How a value is written |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of Figma Type: basic, grid, label, text, shape, stacked.

| Figma value | In code |
|---|---|
| `basic` | One ring for each item. |
| `grid` | `showGrid`. |
| `label` | `showLabels`. |
| `text` | One item with `max` and `centerText`. |
| `shape` | One item with `max`, `thickness={24}` and `centerText`. |
| `stacked` | `stacked` with `centerText`. |

`ChartCard`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `title` | `string` | required | none | |
| `children` | `ReactNode` | required | Slot | One chart. |
| `description` | `string` | none | none | |
| `footerText` | `string` | none | Footer Text | The main finding in words, for example "Up by 5.2 % this month". |
| `footerIcon` | `LucideIcon` | `TrendingUp` | Icon | |
| `footerDescription` | `string` | none | Footer Descripion Text | |
| `className` | `string` | none | none | Position in the layout only |

`ChartLegend`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `items` | `{ label: string; color?: ChartColor; icon?: LucideIcon }[]` | required | Item 1 to Item 5 | `color` is a number from 1 to 5. `icon` replaces the colored square |
| `className` | `string` | none | none | Position in the layout only |

`ChartTooltip`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `items` | `{ label: string; value: string; color?: ChartColor }[]` | required | Item 1 to Item 3 | `value` is a ready text with its unit |
| `header` | `string` | none | Show Header + Header | First line, such as the month |
| `total` | `{ label: string; value: string }` | none | Show Footer | Last line, for example the sum. |
| `className` | `string` | none | none | Position in the layout only |

## Invalid combinations
- `colorByItem` with more entries in `series` — MUST NOT be used together: a color would mean two things. Checked by: manual (review by hand).
- `labelsInside` with `orientation="vertical"` — MUST NOT be used together: the names fit only into rows. Checked by: manual (review by hand).
- `centerText` with `variant="pie"` or with `innerData` — MUST NOT be used together: there is no hole for it, so it is not shown. Checked by: manual (review by hand).
- A filled `RadarChart` with more entries in `series` that could cover each other — MUST NOT be used together: the second one is solid. Use `filled={false}`. Checked by: manual (review by hand).

## Behavior
- Tapping a bar, line or area chart shows exact values. Charts draw the legend and the tooltip by themselves. `ChartLegend` and `ChartTooltip` alone are for drawings of your own.
- At most about six labels fit under a chart on a phone.
- Text inside the drawings stops growing at 150 %, or it would overlap.
- The axis always contains zero.

## Touch
- A place in a chart can be narrower than 48, so nothing important may depend on tapping it.

## Accessibility
- MUST have an `accessibilityLabel` that says what the chart shows. Screen readers read it with all values as one item. Checked by: automated (TypeScript, in `npm run check`).
- MUST NOT rely on color alone. Keep the legend or the labels. Checked by: manual (review by hand).
- SHOULD say the main finding in words in `footerText`. Checked by: manual (review by hand).

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Tap a slice of `PieChart` | Calls `onActiveIndexChange` with its index. Screen readers read every value in the label instead. |

Charts are not focusable: screen readers read every value in the label. Only a `PieChart` with `onActiveIndexChange` takes taps.

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.background` | `bg-background` | Canvas of a screen and of the bars, sheets and tables that sit on it. |
| `color.popover` | `bg-popover` | Surface of small floating layers: toasts and chart tooltips. A Bottom Sheet uses background. |
| `color.popover-foreground` | `text-popover-foreground` | Text and icons in toasts and chart tooltips. |
| `color.muted-foreground` | `text-muted-foreground` | Supporting text: descriptions, help text, placeholders, dates, inactive tabs. |
| `color.border` | `bg-border`, `border-border` | Dividing lines and outlines of things that are not form controls: Divider, Card, Table, Accordion, bars. |
| `color.chart-1` | `border-chart-1` | First data series in a chart. |
| `color.chart-2` | `border-chart-2` | Second data series in a chart. |
| `color.chart-3` | `border-chart-3` | Third data series in a chart. |
| `color.chart-4` | `border-chart-4` | Fourth data series in a chart. |
| `color.chart-5` | `border-chart-5` | Fifth data series in a chart. |
| `color.destructive-foreground` | `text-destructive-foreground` | Text and icons on destructive-fill. |
| `font.sans-medium` | `font-sans-medium` | Medium weight: labels, buttons, small text. |
| `font.sans-semibold` | `font-sans-semibold` | SemiBold weight: headings h2 to h4, card titles, badges. |
| `font.sans-bold` | `font-sans-bold` | Bold weight: h1, the large title of a Top Bar, big numbers in charts. |
| `text.xs` | `text-xs` | Badges, tab labels under icons, raised field labels, captions in charts. |
| `text.sm` | `text-sm` | Default interface text: labels, buttons, fields, list rows, help text. |
| `text.base` | `text-base` | Body text for reading, card titles, large buttons. |
| `text.2xl` | `text-2xl` | Heading of a section (h3). |
| `text.3xl` | `text-3xl` | Heading of a screen (h2) and numbers in charts. |
| `text.4xl` | `text-4xl` | The largest heading (h1) and the main number in a chart. |
| `radius.xs` | `rounded-xs` | Color squares in a chart legend. |
| `radius.md` | `rounded-md` | Default controls: buttons, fields, toggles, toasts, images, Skeleton. |
| `radius.lg` | `rounded-lg` | Boxes: Tabs, boxed Radio and Switch rows, Calendar, Chart Card, Code block. |
| `shadow.lg` | `shadow-lg` | Things that float: Floating Button, chart tooltip, Switch thumb. |

## Content
- Title: what is measured. `footerText`: what follows from it, "Up by 5.2 % this month".
- Units through `formatValue`, not in the labels.

## Examples
### Correct
```tsx
<ChartCard title="Visitors" footerText="Up by 5.2 % this month">
  <BarChart
    accessibilityLabel="Visitors by month"
    data={[{ label: 'Jan', values: [186, 80] }, { label: 'Feb', values: [305, 200] }]}
    series={[{ label: 'Desktop' }, { label: 'Mobile' }]}
  />
</ChartCard>
<RadialChart accessibilityLabel="Budget spent" data={[{ label: 'Spent', value: 320 }]} max={500} centerText="320 €" centerDescription="of 500 €" />
```
### Incorrect
```tsx
<PieChart data={twelveMonths} accessibilityLabel="Visitors" />      // WHY: months are a change over time, use LineChart or BarChart
<BarChart data={data} series={[{ label: 'A', color: '#f00' }]} />   // WHY: colors are numbers 1 to 5, and accessibilityLabel is missing
```

## Agent rules
- MUST pick the chart by the question it answers, as in "When to use". Checked by: manual (review by hand).
- MUST put every chart in a `ChartCard` or under its own heading. Checked by: manual (review by hand).
- SHOULD have at most three series, and at most five slices with the rest as "Other". Checked by: manual (review by hand).

## Related
Use instead:
- Use Table instead when exact values matter.
- Use Progress instead when it is the state of a task.

Not in this system: `Chart`, `DonutChart`, `ChartContainer`, `Sparkline`, `Gauge`, `ScatterChart` — use one of the six charts, `PieChart` with `variant="donut"` for a donut.
