---
name: Text
import: "import { Text } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: "26:239"
aliases: heading, title, paragraph, label, typography, caption
spec-version: 4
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

| Value | Meaning | Figma value |
|---|---|---|
| `h1` | 36 points, bold. One on a screen, only where there is no `TopBar`. | `mobile` |
| `h2` | 30 points, semibold. The main heading of a screen. | none |
| `h3` | 24 points, semibold. A part of a screen. | none |
| `h4` | 20 points, semibold. A smaller part. | none |
| `p` | 16 points. Ordinary text. | none |
| `lead` | 20 points, gray. The first sentence under a large heading. | none |
| `large` | 18 points, semibold. A value or a name that stands out, not a heading. | none |
| `small` | 14 points, medium. Labels and rows. | none |
| `muted` | 14 points, medium, gray. Less important information. | none |

Allowed values of Figma Breakpoint: desktop, mobile.

| Figma value | In code |
|---|---|
| `desktop` | Not used in the app. |
| `mobile` | `variant="h1"`. |

Do NOT use: `size`, `weight`, `color`, `as`, `"body"`, `"caption"`, `"title"` — they don't exist.

## Invalid combinations
- `font-bold` or `fontWeight` with any variant — MUST NOT be used together: Geist has one file per weight. Use `font-sans`, `font-sans-medium`, `font-sans-semibold` or `font-sans-bold`. Checked by: manual (review by hand).

## Behavior
- The text grows with the system setting. Nothing turns that off.
- Inside components such as `Button` it takes their color and size.

## Touch
- It is not pressed.

## Accessibility
- MUST use `h1` to `h4` for headings, so people can jump between them. Checked by: automated (test `text.test.tsx`, in `npm run check`).
- MUST NOT pick a heading only for its size. Checked by: manual (review by hand).
- MUST NOT set `allowFontScaling={false}`. Checked by: automated (lint `mobile-ui/keep-font-scaling`, in `npm run check`).

## Keyboard and system input
Takes no keyboard input: it is not focusable and has no action.

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.foreground` | `text-foreground` | Default color of text and icons. |
| `color.muted-foreground` | `text-muted-foreground` | Supporting text: descriptions, help text, placeholders, dates, inactive tabs. |
| `font.sans` | `font-sans` | Regular weight: body text and text typed into fields. |
| `font.sans-medium` | `font-sans-medium` | Medium weight: labels, buttons, small text. |
| `font.sans-semibold` | `font-sans-semibold` | SemiBold weight: headings h2 to h4, card titles, badges. |
| `font.sans-bold` | `font-sans-bold` | Bold weight: h1, the large title of a Top Bar, big numbers in charts. |
| `text.sm` | `text-sm` | Default interface text: labels, buttons, fields, list rows, help text. |
| `text.base` | `text-base` | Body text for reading, card titles, large buttons. |
| `text.lg` | `text-lg` | Title of an empty state and emphasized paragraphs. |
| `text.xl` | `text-xl` | Smallest heading (h4) and lead paragraph. |
| `text.2xl` | `text-2xl` | Heading of a section (h3). |
| `text.3xl` | `text-3xl` | Heading of a screen (h2) and numbers in charts. |
| `text.4xl` | `text-4xl` | The largest heading (h1) and the main number in a chart. |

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
- MUST import `Text` from the library, never from `react-native`. Checked by: automated (lint `mobile-ui/use-library-components`, in `npm run check`).
- MUST use color tokens such as `text-muted-foreground`. Checked by: manual (review by hand).
- SHOULD let text wrap. `numberOfLines` is for rows where the whole text is one press away. Checked by: manual (review by hand).

## Related
Not in this system: `Heading`, `Typography`, `Title`, `Paragraph`, `Caption` — use `Text` with `variant`.
