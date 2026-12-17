---
name: Badge
import: "import { Badge, BadgeNumber } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: "26:169"
aliases: status, tag, label, count, unread, notification dot
spec-version: 1
---

# Badge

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
- `default` — the primary color, for what should stand out.
- `secondary` — gray, for a category.
- `outline` — only a border, the quietest.
- `verified` — blue with its own icon.
- `success` — green: paid, approved.
- `pending` — orange: waiting.
- `error` — red: failed, rejected.
- `info` — blue: new, in progress.

Allowed values of Figma Variant: Default, Secondary, Outline, Verified, Green (Success), Orange (Pending), Red (Error), Blue (Info).
- `Default` — `variant="default"`.
- `Secondary` — `variant="secondary"`.
- `Outline` — `variant="outline"`.
- `Verified` — `variant="verified"`.
- `Green (Success)` — `variant="success"`.
- `Orange (Pending)` — `variant="pending"`.
- `Red (Error)` — `variant="error"`.
- `Blue (Info)` — `variant="info"`.

Do NOT use: `children`, `text`, `color`, `size`, `"warning"`, `"destructive"` — they don't exist.

`BadgeNumber`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `badgeText` | `number` | `0` | Badge Text | Number to show. Above 99 it says "99+". |
| `variant` | `'default' \| 'secondary' \| 'outline' \| 'verified' \| 'success' \| 'pending' \| 'error' \| 'info'` | `'default'` | Variant | `verified` shows its icon instead of a number. |
| `accessibilityLabel` | `string` | none | none | Says what the number counts, for example "3 unread messages". |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of variant: default, secondary, outline, verified, success, pending, error, info.
- `default` — the primary color.
- `secondary` — gray, used in `Tabs`.
- `outline` — only a border.
- `verified` — the icon instead of a number.
- `success` — green.
- `pending` — orange.
- `error` — red, for unread messages.
- `info` — blue.

Allowed values of Figma Variant: Default, Secondary, Outline, Red (Error), Green (Success), Orange (Pending), Verified, Blue (Info).
- `Default` — `variant="default"`.
- `Secondary` — `variant="secondary"`.
- `Outline` — `variant="outline"`.
- `Red (Error)` — `variant="error"`.
- `Green (Success)` — `variant="success"`.
- `Orange (Pending)` — `variant="pending"`.
- `Verified` — `variant="verified"`.
- `Blue (Info)` — `variant="info"`.

## Invalid combinations
- `BadgeNumber` with `variant="verified"` and `badgeText` — MUST NOT be used together: the icon replaces the number.

## Behavior
- A badge is as wide as its text.
- `BadgeNumber` shows `99+` for more than 99. It shows 0 too, so leave it out when there is nothing.

## Touch
- It is not pressed.

## Accessibility
- MUST say the status in words, never only with the color. Checked by: review (by hand).
- MUST say what a number counts, in `accessibilityLabel` or in the name of the row around it. Checked by: review (by hand).
- White text on `success`, `pending`, `info` and `verified` is below the contrast minimum, as in Figma. Repeat what is essential elsewhere.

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
- MUST keep one color for one status in the whole app. Checked by: review (by hand).
- SHOULD have at most one badge in a row.

## Related
Use instead:
- Use Chip instead when people turn it on and off.

Not in this system: `Tag`, `Pill`, `StatusBadge`, `NotificationDot` — use `Badge` or `BadgeNumber`.

Works with: `Item`, `Tabs`, which has its own `badge`.
