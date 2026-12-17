---
name: Accordion
import: "import { Accordion } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: "22:1330"
aliases: FAQ, collapsible, expandable, show more, details
spec-version: 3
---

# Accordion

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
Questions that open to show their answer.

## When to use
- Help, frequent questions, details most people skip.

## When NOT to use
- Content everyone needs → show it.
- Parts of a screen people switch between → `Tabs`.
- Rows that open another screen → `ActionItem`.

## Anatomy
Rows with a label and an arrow. The content opens under the row.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `items` | `AccordionItem[]` | required | Item 3 to Item 8 | From top to bottom |
| `defaultOpen` | `string[]` | `[]` | none | Values of the items that start open. |
| `multiple` | `boolean` | `false` | none | Lets more than one item stay open. |
| `className` | `string` | none | none | Position in the layout only |

One item: `{ value, label, content }`. `content` is a text or any component.

Do NOT use: `children`, `type`, `collapsible`, `value`, `title` — they don't exist.

## Invalid combinations
- More values in `defaultOpen` without `multiple` — MUST NOT be used together: they would close with the first press. Checked by: manual (review by hand).

## Behavior
- One item is open at a time. With `multiple` any number can be.
- It keeps its own state. The screen only says what starts open.
- With reduced motion it opens without animation.

## Touch
- A whole row can be pressed.

## Accessibility
- Screen readers read the label, "button" and whether it is open. Closed content is skipped.
- MUST NOT hide an error or a required field in a closed item. Checked by: manual (review by hand).

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Double tap (VoiceOver, TalkBack) | Opens or closes the section of that header. |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and presses it. The component adds no keys of its own. |

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.muted-foreground` | `text-muted-foreground` | Supporting text: descriptions, help text, placeholders, dates, inactive tabs. |
| `color.border` | `border-border` | Dividing lines and outlines of things that are not form controls: Divider, Card, Table, Accordion, bars. |
| `color.focus-ring` | `ring-focus-ring` | Ring around the control that has keyboard focus. |
| `text.sm` | `text-sm` | Default interface text: labels, buttons, fields, list rows, help text. |
| `radius.md` | `rounded-md` | Default controls: buttons, fields, toggles, toasts, images, Skeleton. |

## Content
- The label is a question or a clear topic, so people know what opens.

## Examples
### Correct
```tsx
<Accordion
  defaultOpen={['returns']}
  items={[
    { value: 'returns', label: 'Can I return it?', content: 'Yes, within 14 days.' },
    { value: 'delivery', label: 'When will it arrive?', content: 'In two working days.' },
  ]}
/>
```
### Incorrect
```tsx
<Accordion items={[{ value: 'price', label: 'Price', content: '12 EUR' }]} />  // WHY: people need the price, show it
```

## Agent rules
- MUST NOT be put inside another `Accordion`. Checked by: manual (review by hand).
- SHOULD have at least two items. Checked by: manual (review by hand).

## Related
Use instead:
- Use Tabs instead when people switch between parts of the same importance.

Not in this system: `Collapsible`, `AccordionTrigger`, `AccordionContent`, `Disclosure` — use `Accordion` with `items`.
