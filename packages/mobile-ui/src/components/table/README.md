---
name: Table
import: "import { Table } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: "325:388"
aliases: data table, grid, columns, invoice rows
spec-version: 3
---

# Table

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
Rows and columns of data people compare.

## When to use
- Two to four columns where the difference between rows matters, such as a list of fees.

## When NOT to use
- A list of things → `Item`. On a phone it is almost always better.
- A trend → a chart.

## Anatomy
A row of headings, the rows, `[a last row with totals]`, `[caption]`.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `columns` | `TableColumn<Row>[]` | required | Show 1st Column to Show Last Column | From left to right |
| `rows` | `Row[]` | required | none | |
| `getRowKey` | `(row: Row) => string` | required | none | A text that is different for each row |
| `caption` | `string` | none | Show Caption + Caption Text | Text under the table |
| `className` | `string` | none | none | Position in the layout only |

One column: `{ key, label, cell, width?, align?, footer? }`. `cell` gets the row and returns a text or a small component. `width` is in points, 120 without it. `align` is `'left'` or `'right'`. `footer` (Show Footer in Figma) fills the last row.

Do NOT use: `data`, `children`, `onRowPress`, `sortable`, `striped` — they don't exist.

## Invalid combinations
- A vertical `ScrollArea` with a `Table` inside — MUST NOT be used together: the headings would scroll away. Checked by: manual (review by hand).

## Behavior
- It scrolls sideways when the columns do not fit. Put the most important column first.
- All rows are drawn at once. Keep it under about 50.
- This is a web pattern, kept because it is in Figma.

## Touch
- Rows are not pressed. A `Switch` or a `Button` in a cell has its own touch area.

## Accessibility
- A row with only texts is read as one sentence: "Invoice: INV001, Amount: 250 €".
- SHOULD return texts from `cell`. With a component inside, screen readers go cell by cell. Checked by: manual (review by hand).

## Keyboard and system input
Takes no keyboard input: it is not focusable and has no action. A wide table scrolls sideways with a swipe.

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.muted` | `bg-muted` | Quiet areas that are not the action: track of Tabs and Slider, background of images, avatars and icons, table footer, active tab in Bottom Navigation. |
| `color.muted-foreground` | `text-muted-foreground` | Supporting text: descriptions, help text, placeholders, dates, inactive tabs. |
| `color.border` | `border-border` | Dividing lines and outlines of things that are not form controls: Divider, Card, Table, Accordion, bars. |
| `font.sans-medium` | `font-sans-medium` | Medium weight: labels, buttons, small text. |
| `text.sm` | `text-sm` | Default interface text: labels, buttons, fields, list rows, help text. |

## Content
- Headings of one word. Numbers on the right, with the same number of decimals.

## Examples
### Correct
```tsx
<Table
  rows={fees}
  getRowKey={(row) => row.id}
  columns={[
    { key: 'name', label: 'Fee', cell: (row) => row.name, footer: 'Total' },
    { key: 'amount', label: 'Amount', align: 'right', cell: (row) => row.amount, footer: total },
  ]}
/>
```
### Incorrect
```tsx
<Table rows={people} columns={eightColumns} />   // WHY: eight columns do not fit a phone; use Item and show the rest on a detail
```

## Agent rules
- MUST propose rows of `Item` first and use `Table` only when people compare columns. Checked by: manual (review by hand).
- SHOULD have at most four columns. Checked by: manual (review by hand).

## Related
Use instead:
- Use Item instead when every row is a thing people open.

Not in this system: `DataTable`, `DataGrid`, `TableRow`, `TableCell`, `TableHeader` — use `Table` with `columns` and `rows`.
