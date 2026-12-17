---
name: Badge
import: "import { Badge, BadgeNumber } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: "26:169"
aliases: status, tag, label, count, unread, notification dot
spec-version: 3
---

# Badge

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
A short status or category. `BadgeNumber` is a small count.

## When to use
- One or two words about a thing: New, Paid, Pending.
- `BadgeNumber`: how many unread or waiting things there are.

## When NOT to use
- Something to press → `Chip` or `Button`.
- A whole sentence → `Alert`.

## Anatomy
`[leftIcon] label [rightIcon]` in a rounded shape. `BadgeNumber`: one number.

## Variants & props
Variants: default, secondary, outline, verified, success, pending, error, info.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `label` | `string` | required | Label | |
| `variant` | `'default' \| 'secondary' \| 'outline' \| 'verified' \| 'success' \| 'pending' \| 'error' \| 'info'` | `'default'` | Variant | |
| `leftIcon` | `LucideIcon` | none | Show Left Icon + Left Icon | `verified` has its own icon. |
| `rightIcon` | `LucideIcon` | none | Show Right Icon + Right Icon | |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of variant: default, secondary, outline, verified, success, pending, error, info.

| Value | Meaning | Figma value |
|---|---|---|
| `default` | The primary color, for what should stand out. | `default` |
| `secondary` | Gray, for a category. | `secondary` |
| `outline` | Only a border, the quietest. | `outline` |
| `verified` | Blue with its own icon. | `verified` |
| `success` | Green: paid, approved. | `green-success` |
| `pending` | Orange: waiting. | `orange-pending` |
| `error` | Red: failed, rejected. | `red-error` |
| `info` | Blue: new, in progress. | `blue-info` |

Do NOT use: `children`, `text`, `color`, `size`, `"warning"`, `"destructive"` — they don't exist.

`BadgeNumber`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `badgeText` | `number` | `0` | Badge Text | Number to show. Above 99 it says "99+". |
| `variant` | `'default' \| 'secondary' \| 'outline' \| 'verified' \| 'success' \| 'pending' \| 'error' \| 'info'` | `'default'` | Variant | `verified` shows its icon instead of a number. |
| `accessibilityLabel` | `string` | none | none | Says what the number counts, for example "3 unread messages". |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of variant: default, secondary, outline, verified, success, pending, error, info.

| Value | Meaning | Figma value |
|---|---|---|
| `default` | The primary color. | `default` |
| `secondary` | Gray, used in `Tabs`. | `secondary` |
| `outline` | Only a border. | `outline` |
| `verified` | The icon instead of a number. | `verified` |
| `success` | Green. | `green-success` |
| `pending` | Orange. | `orange-pending` |
| `error` | Red, for unread messages. | `red-error` |
| `info` | Blue. | `blue-info` |


## Invalid combinations
- `BadgeNumber` with `variant="verified"` and `badgeText` — MUST NOT be used together: the icon replaces the number. Checked by: manual (review by hand).

## Behavior
- A badge is as wide as its text.
- `BadgeNumber` shows `99+` for more than 99. It shows 0 too, so leave it out when there is nothing.

## Touch
- It is not pressed.

## Accessibility
- MUST say the status in words, never only with the color. Checked by: manual (review by hand).
- MUST say what a number counts, in `accessibilityLabel` or in the name of the row around it. Checked by: manual (review by hand).
- White text on `success`, `pending`, `info` and `verified` is below the contrast minimum, as in Figma. Repeat what is essential elsewhere.

## Keyboard and system input
Takes no keyboard input: it is not focusable and has no action.

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.background` | `bg-background` | Canvas of a screen and of the bars, sheets and tables that sit on it. |
| `color.foreground` | `text-foreground` | Default color of text and icons. |
| `color.primary` | `bg-primary` | The one main action and the chosen state: default Button, Floating Button, checked Checkbox, Radio and Switch, active tab, border of a focused field. |
| `color.primary-foreground` | `text-primary-foreground` | Text and icons on a primary fill. |
| `color.secondary` | `bg-secondary` | Fill of controls of lower importance: secondary Button and Badge. |
| `color.secondary-foreground` | `text-secondary-foreground` | Text and icons on a secondary fill. |
| `color.border` | `border-border` | Dividing lines and outlines of things that are not form controls: Divider, Card, Table, Accordion, bars. |
| `color.success` | `bg-success` | Something went well: Success Badge, text and border of the Success Alert. White text on it has low contrast, so never small essential text. |
| `color.success-foreground` | `text-success-foreground` | Text on a success fill and the pale background of the Success Alert. |
| `color.warning` | `bg-warning` | Needs attention but nothing failed: Warning Badge, text and border of the Warning Alert. White text on it has low contrast, so never small essential text. |
| `color.warning-foreground` | `text-warning-foreground` | Text on a warning fill and the pale background of the Warning Alert. |
| `color.info` | `bg-info` | Neutral information: Info Badge, text and border of the Info Alert. White text on it has low contrast, so never small essential text. |
| `color.info-foreground` | `text-info-foreground` | Text on an info fill and the pale background of the Info Alert. |
| `color.destructive-fill` | `bg-destructive-fill` | Filled red background of the destructive Button and Badge. |
| `color.destructive-foreground` | `text-destructive-foreground` | Text and icons on destructive-fill. |
| `color.verified-foreground` | `text-verified-foreground` | Text and icon on the blue Verified badge. |
| `font.sans-semibold` | `font-sans-semibold` | SemiBold weight: headings h2 to h4, card titles, badges. |
| `text.xs` | `text-xs` | Badges, tab labels under icons, raised field labels, captions in charts. |

## Content
- One or two words, the same word for the same status in the whole app.

## Examples
### Correct
```tsx
<Badge variant="success" label="Paid" />
<BadgeNumber badgeText={3} variant="error" accessibilityLabel="3 unread messages" />
```
### Incorrect
```tsx
<Badge variant="warning" label="Waiting" />     // WHY: the orange one is called pending
<Badge label="Show unpaid" />                   // WHY: a filter is a Chip
```

## Agent rules
- MUST keep one color for one status in the whole app. Checked by: manual (review by hand).
- SHOULD have at most one badge in a row. Checked by: manual (review by hand).

## Related
Use instead:
- Use Chip instead when people turn it on and off.

Not in this system: `Tag`, `Pill`, `StatusBadge`, `NotificationDot`, `StatusPill` — use `Badge` or `BadgeNumber`.

Works with: `Item`, `Tabs`, which has its own `badge`.
