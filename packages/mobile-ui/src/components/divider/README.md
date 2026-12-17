---
name: Divider
import: "import { Divider } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: "118:2690"
aliases: separator, line, hr, rule
spec-version: 3
---

# Divider

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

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

| Value | Meaning | Figma value |
|---|---|---|
| `horizontal` | Between things under each other. | `horizontal` |
| `vertical` | Between things in a row. The row needs a height. | `vertical` |

Do NOT use: `color`, `thickness`, `label`, `inset` — they don't exist.

## Invalid combinations
- A `Divider` around a `Card` — MUST NOT be used together: the card has its own border. Checked by: manual (review by hand).

## Behavior
- It fills the width or the height of its parent.

## Touch
- It is not pressed.

## Accessibility
- MUST stay hidden from screen readers. Checked by: automated (test `divider.test.tsx`, in `npm run check`).

## Keyboard and system input
Takes no keyboard input: it is not focusable and has no action.

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.border` | `bg-border` | Dividing lines and outlines of things that are not form controls: Divider, Card, Table, Accordion, bars. |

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
- SHOULD try more space or a heading first. Checked by: manual (review by hand).
- SHOULD NOT be after the last thing. Checked by: manual (review by hand).

## Related
Use instead:
- Use FieldSeparator instead when there is a word in the line.

Not in this system: `Separator`, `HorizontalRule` — use `Divider`.
