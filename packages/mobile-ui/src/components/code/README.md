---
name: Code
import: "import { Code, InlineCode } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: "40:330"
aliases: code block, snippet, monospace, command
spec-version: 3
---

# Code

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
Technical text in Geist Mono. `Code` shows several lines, `InlineCode` a short value.

## When to use
- Technical content, such as a command, an API key or an error for support.

## When NOT to use
- Anything else. Most apps never need it → `Text`.

## Anatomy
Text on a gray background.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `text` | `string` | required | none | With line breaks |
| `className` | `string` | none | none | Position in the layout only |

Do NOT use: `children`, `language`, `showLineNumbers`, `code` — they don't exist.

`InlineCode`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `text` | `string` | required | Text | One short value |
| `className` | `string` | none | none | Position in the layout only |

## Invalid combinations
None.

## Behavior
- Long lines of `Code` scroll sideways.
- The text can be selected and copied.
- `InlineCode` is its own box. It cannot stand inside a sentence that wraps.
- There are no colors for parts of the code.

## Touch
- It is not pressed. For copying add a `Button`.

## Accessibility
- SHOULD have a heading or a text that says what the code is. Checked by: manual (review by hand).

## Keyboard and system input
Takes no keyboard input: it is not focusable and has no action. Long lines scroll sideways with a swipe.

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.muted` | `bg-muted` | Quiet areas that are not the action: track of Tabs and Slider, background of images, avatars and icons, table footer, active tab in Bottom Navigation. |
| `color.border` | `border-border` | Dividing lines and outlines of things that are not form controls: Divider, Card, Table, Accordion, bars. |
| `color.code` | `bg-code` | Dark background of a Code block, the same in both themes. |
| `color.code-foreground` | `text-code-foreground` | Text in a Code block. |
| `font.mono` | `font-mono` | Code and Inline Code only. |
| `text.sm` | `text-sm` | Default interface text: labels, buttons, fields, list rows, help text. |
| `text.base` | `text-base` | Body text for reading, card titles, large buttons. |
| `radius.sm` | `rounded-sm` | Small parts inside something larger: icon tile of an Item, option rows, Inline Code. |
| `radius.lg` | `rounded-lg` | Boxes: Tabs, boxed Radio and Switch rows, Calendar, Chart Card, Code block. |

## Content
- Only the code, without the `$` sign before a command.

## Examples
### Correct
```tsx
<InlineCode text="npm install" />
<Code text={source} />
```
### Incorrect
```tsx
<InlineCode text="Paid" />                      // WHY: a status is a Badge
<Text className="font-mono">{source}</Text>     // WHY: long lines would wrap and lose their shape
```

## Agent rules
- MUST NOT be used for amounts, dates or names. Checked by: manual (review by hand).

## Related
Use instead:
- Use Badge instead when it is a status.

Not in this system: `CodeBlock`, `Kbd`, `Pre` — use `Code` or `InlineCode`.
