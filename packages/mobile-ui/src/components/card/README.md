---
name: Card
import: "import { Card } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: "17374:183180"
aliases: panel, box, tile, summary
spec-version: 1
---

# Card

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
- `Card` inside a `Card` — MUST NOT be used together: the two borders say nothing. Use a `Divider` or a heading.

## Behavior
- It is as wide as its parent and as high as its content.
- `footer` holds one or two Buttons.

## Touch
- The card itself cannot be pressed. Put a `Button` inside.

## Accessibility
- MUST announce its title as a heading. Checked by: test `card.test.tsx`.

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
- MUST NOT be used for each row of a list. Checked by: review (by hand).
- SHOULD be used only when space and a heading are not enough to show what belongs together.

## Related
Use instead:
- Use Item instead when it is a row of a list.
- Use ChartCard instead when there is a chart inside.

Not in this system: `CardHeader`, `CardContent`, `CardFooter`, `CardTitle`, `CardDescription`, `Paper` — use `title`, `description`, `children` and `footer` of `Card`.
