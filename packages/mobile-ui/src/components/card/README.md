---
name: Card
import: "import { Card } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: "17374:183180"
aliases: panel, box, tile, summary
spec-version: 3
---

# Card

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
Groups things that belong together.

## When to use
- A summary, an offer, a small form.

## When NOT to use
- Every row of a list → `Item` in an `ItemGroup`.
- A chart → `ChartCard`.
- A message → `Alert`.

## Anatomy
Under each other: `[title and description] [children] [footer]`.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `title` | `string` | none | Card Header + Card Title | |
| `description` | `string` | none | Card Description | |
| `footer` | `ReactNode` | none | Card Footer + Swap Footer | Usually one or two Buttons. |
| `className` | `string` | none | none | Position in the layout only |

It also takes the props of `View`. The content goes to `children` (Card Content in Figma).

Do NOT use: `onPress`, `variant`, `header`, `padding` — they don't exist.

## Invalid combinations
- `Card` inside a `Card` — MUST NOT be used together: the two borders say nothing. Use a `Divider` or a heading. Checked by: manual (review by hand).

## Behavior
- It is as wide as its parent and as high as its content.
- `footer` holds one or two Buttons.

## Touch
- The card itself cannot be pressed. Put a `Button` inside.

## Accessibility
- MUST announce its title as a heading. Checked by: automated (test `card.test.tsx`, in `npm run check`).

## Keyboard and system input
Takes no keyboard input: it is not focusable and has no action. Content inside it, such as a `Button`, keeps its own input.

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.card` | `bg-card` | Surface of a Card and of Carousel slides. |
| `color.card-foreground` | `text-card-foreground` | Text and icons on a card surface. |
| `color.muted-foreground` | `text-muted-foreground` | Supporting text: descriptions, help text, placeholders, dates, inactive tabs. |
| `color.border` | `border-border` | Dividing lines and outlines of things that are not form controls: Divider, Card, Table, Accordion, bars. |
| `font.sans-semibold` | `font-sans-semibold` | SemiBold weight: headings h2 to h4, card titles, badges. |
| `text.sm` | `text-sm` | Default interface text: labels, buttons, fields, list rows, help text. |
| `text.base` | `text-base` | Body text for reading, card titles, large buttons. |
| `radius.xl` | `rounded-xl` | Cards and Carousel slides. |
| `shadow.sm` | `shadow-sm` | Slightly raised surfaces: Card, Calendar, active tab, Slider thumb. |

## Content
- Title: two to four words. Description: one sentence.

## Examples
### Correct
```tsx
<Card title="Monthly plan" description="Renews on 1 May" footer={<Button size="medium" buttonText="Change" onPress={change} />}>
  <Text variant="large">12 EUR</Text>
</Card>
```
### Incorrect
```tsx
<Card><CardHeader /></Card>                                // WHY: there are no parts, use title and description
<Pressable onPress={open}><Card title="Invoice" /></Pressable>  // WHY: it does not look pressable, use Item with onPress
```

## Agent rules
- MUST NOT be used for each row of a list. Checked by: manual (review by hand).
- SHOULD be used only when space and a heading are not enough to show what belongs together. Checked by: manual (review by hand).

## Related
Use instead:
- Use Item instead when it is a row of a list.
- Use ChartCard instead when there is a chart inside.

Not in this system: `CardHeader`, `CardContent`, `CardFooter`, `CardTitle`, `CardDescription`, `Paper`, `CardView`, `Tile` — use `title`, `description`, `children` and `footer` of `Card`.
