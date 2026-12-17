---
name: Blockquote
import: "import { Blockquote } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: "26:245"
aliases: quote, quotation, testimonial
spec-version: 1
---

# Blockquote

## Purpose
Somebody else's words, set apart from the text.

## When to use
- A quotation in an article, a review of a customer.

## When NOT to use
- A warning or a tip → `Alert`.

## Anatomy
A line on the left and the text.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `text` | `string` | required | Text | The quotation |
| `className` | `string` | none | none | Position in the layout only |

Do NOT use: `children`, `author`, `cite` — they don't exist.

## Invalid combinations
None.

## Behavior
- Figma shows it in italics. The app has no italic Geist, so it is upright.

## Touch
- It is not pressed.

## Accessibility
- SHOULD have its author in a text next to it, because screen readers do not say that it is a quotation.

## Content
- One to three sentences. The author is written under it with `Text variant="muted"`.

## Examples
### Correct
```tsx
<Blockquote text="“Less, but better.”" />
<Text variant="muted">Dieter Rams</Text>
```
### Incorrect
```tsx
<Blockquote text="You cannot undo this." />   // WHY: a warning is an Alert
```

## Agent rules
- MUST NOT be used to make ordinary text stand out. Checked by: review (by hand).

## Related
Use instead:
- Use Alert instead when it is a message from the app.

Not in this system: `Quote`, `PullQuote` — use `Blockquote`.
