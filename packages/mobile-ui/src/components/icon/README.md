---
name: Icon
import: "import { Icon } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: none
aliases: lucide, symbol, glyph, pictogram
spec-version: 3
---

# Icon

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
Draws a Lucide icon in a token color.

## When to use
- Next to text or inside another component's free place, such as `leftAddon`.

## When NOT to use
- Something to press → `Button` with `version="icon"`.
- A logo, flag or payment card → [icon sets](../../icon-sets/README.md).
- A component that takes an icon as a prop → pass `Send`, not `<Icon as={Send} />`.

## Anatomy
Only the icon.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `as` | `LucideIcon` | required | none | The Lucide icon to draw, for example `as={Check}`. |
| `className` | `string` | none | none | Size and color, such as `size-4 text-primary`. Without it 24 points in the color of text |

It also takes the props of a Lucide icon, such as `strokeWidth`. Not `size` and `color`.

Do NOT use: `name`, `source`, `library` — they don't exist.

## Invalid combinations
- `Icon` with a margin in `className` — MUST NOT be used together: it does nothing. Put the icon in a `View`. Checked by: manual (review by hand).

## Behavior
- Names in Figma match Lucide: `Icon / Send` is `Send`.
- Inside components such as `Button` it takes their color and size.

## Touch
- It is not pressed.

## Accessibility
- MUST NOT be the only place of an information, because screen readers skip it. Checked by: manual (review by hand).
- MUST stay hidden from screen readers. Checked by: automated (test `icon.test.tsx`, in `npm run check`).

## Keyboard and system input
Takes no keyboard input: it is not focusable and has no action.

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.foreground` | `text-foreground` | Default color of text and icons. |
| `color.primary` | `text-primary` | The one main action and the chosen state: default Button, Floating Button, checked Checkbox, Radio and Switch, active tab, border of a focused field. |

## Content
- One meaning for each icon in the whole app.

## Examples
### Correct
```tsx
<Icon as={Check} className="size-4 text-primary" />
<Button buttonText="Send" leftIcon={Send} onPress={send} />
```
### Incorrect
```tsx
<Icon name="check" size={16} color="#0a0" />                 // WHY: use as={Check} and token classes
<Pressable onPress={remove}><Icon as={Trash2} /></Pressable> // WHY: no name and a small touch area, use Button version="icon"
```

## Agent rules
- MUST import the icon from `lucide-react-native`. Checked by: manual (review by hand).
- MUST check that the icon exists in Lucide before using it. Checked by: automated (TypeScript, in `npm run check`).
- SHOULD use `size-4` next to small text, `size-5` in rows and `size-6` alone. Checked by: manual (review by hand).

## Related
Use instead:
- Use Button instead when it can be pressed.

Not in this system: `SvgIcon`, `IconSymbol`, `MaterialIcons`, `Ionicons` — use `Icon` with a Lucide icon.
