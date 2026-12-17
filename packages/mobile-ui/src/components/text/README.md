---
name: Text
import: "import { Text } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: "26:239"
aliases: heading, title, paragraph, label, typography, caption
spec-version: 3
---

# Text

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
All text in the app, in the right Geist file for each weight.

## When to use
- Every text outside other components.

## When NOT to use
- A quotation, bullets or code → `Blockquote`, `List`, `Code`.
- Text that can be pressed → `Button` with `variant="link"`.

## Anatomy
Only the text.

## Variants & props
Variants: h1, h2, h3, h4, p, lead, large, small, muted.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `variant` | `'h1' \| 'h2' \| 'h3' \| 'h4' \| 'p' \| 'lead' \| 'large' \| 'small' \| 'muted'` | `'p'` | Typography / H1 … Muted | One Figma component per variant |

It also takes the props of `Text` from React Native, such as `children` and `numberOfLines`. Color, alignment and weight go to `className`.

Allowed values of variant: h1, h2, h3, h4, p, lead, large, small, muted.
- `h1` — 36 points, bold. One on a screen, only where there is no `TopBar`.
- `h2` — 30 points, semibold. The main heading of a screen.
- `h3` — 24 points, semibold. A part of a screen.
- `h4` — 20 points, semibold. A smaller part.
- `p` — 16 points. Ordinary text.
- `lead` — 20 points, gray. The first sentence under a large heading.
- `large` — 18 points, semibold. A value or a name that stands out, not a heading.
- `small` — 14 points, medium. Labels and rows.
- `muted` — 14 points, medium, gray. Less important information.

Allowed values of Figma Breakpoint: desktop, mobile.
- `desktop` — not used in the app.
- `mobile` — `variant="h1"`.

Do NOT use: `size`, `weight`, `color`, `as`, `"body"`, `"caption"`, `"title"` — they don't exist.

## Invalid combinations
- `font-bold` or `fontWeight` with any variant — MUST NOT be used together: Geist has one file per weight. Use `font-sans`, `font-sans-medium`, `font-sans-semibold` or `font-sans-bold`.

## Behavior
- The text grows with the system setting. Nothing turns that off.
- Inside components such as `Button` it takes their color and size.

## Touch
- It is not pressed.

## Accessibility
- MUST use `h1` to `h4` for headings, so people can jump between them. Checked by: test `text.test.tsx`.
- MUST NOT pick a heading only for its size. Checked by: review (by hand).
- MUST NOT set `allowFontScaling={false}`. Checked by: review (by hand).

## Keyboard and system input
Takes no keyboard input: it is not focusable and has no action.

## Content
- Sentence case. No text in capital letters.

## Examples
### Correct
```tsx
<Text variant="h2">Account</Text>
<Text variant="muted">Last updated today</Text>
<Text className="font-sans-semibold text-destructive">Overdue</Text>
```
### Incorrect
```tsx
<Text style={{ fontSize: 22, fontWeight: '700' }}>Account</Text>   // WHY: the size is not a token and the weight has no file
<Text className="text-gray-500">Today</Text>                       // WHY: not a token, it does not change in dark; use text-muted-foreground
```

## Agent rules
- MUST import `Text` from the library, never from `react-native`. Checked by: review (by hand).
- MUST use color tokens such as `text-muted-foreground`. Checked by: review (by hand).
- SHOULD let text wrap. `numberOfLines` is for rows where the whole text is one press away. Checked by: review (by hand).

## Related
Not in this system: `Heading`, `Typography`, `Title`, `Paragraph`, `Caption` — use `Text` with `variant`.
