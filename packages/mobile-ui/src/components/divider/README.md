---
name: Divider
import: "import { Divider } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: "118:2690"
aliases: separator, line, hr, rule
spec-version: 1
---

# Divider

## Purpose
A thin line between things.

## When to use
- Between rows or sections that space alone does not separate.

## When NOT to use
- Between rows of a group → `ItemGroup` has its own lines.
- Between two ways in a form, with "or" → `FieldSeparator`.

## Anatomy
One line, 1 point thick.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Orientation | |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of orientation: horizontal, vertical.
- `horizontal` — between things under each other.
- `vertical` — between things in a row. The row needs a height.

Do NOT use: `color`, `thickness`, `label`, `inset` — they don't exist.

## Invalid combinations
- A `Divider` around a `Card` — MUST NOT be used together: the card has its own border.

## Behavior
- It fills the width or the height of its parent.

## Touch
- It is not pressed.

## Accessibility
- MUST stay hidden from screen readers. Checked by: test `divider.test.tsx`.

## Content
- None.

## Examples
### Correct
```tsx
<Divider />
<View className="h-5 flex-row gap-3">
  <Text variant="small">Edit</Text>
  <Divider orientation="vertical" />
  <Text variant="small">Share</Text>
</View>
```
### Incorrect
```tsx
<View className="h-px bg-gray-200" />    // WHY: not a token, it does not change in dark
```

## Agent rules
- SHOULD try more space or a heading first.
- SHOULD NOT be after the last thing.

## Related
Use instead:
- Use FieldSeparator instead when there is a word in the line.

Not in this system: `Separator`, `HorizontalRule` — use `Divider`.
