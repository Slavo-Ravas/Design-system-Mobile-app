---
name: Blockquote
import: "import { Blockquote } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: "26:245"
aliases: quote, quotation, testimonial
spec-version: 3
---

# Blockquote

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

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
- SHOULD have its author in a text next to it, because screen readers do not say that it is a quotation. Checked by: manual (review by hand).

## Keyboard and system input
Takes no keyboard input: it is not focusable and has no action.

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.border` | `border-border` | Dividing lines and outlines of things that are not form controls: Divider, Card, Table, Accordion, bars. |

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
- MUST NOT be used to make ordinary text stand out. Checked by: manual (review by hand).

## Related
Use instead:
- Use Alert instead when it is a message from the app.

Not in this system: `Quote`, `PullQuote` — use `Blockquote`.
