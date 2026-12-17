---
name: toast
import: "import { toast } from '@vacuumlabs/mobile-ui'"
group: Feedback
figma-node: "18482:48401"
aliases: snackbar, sonner, notification, confirmation, undo
spec-version: 3
---

# toast()

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
A short message that confirms what just happened and disappears by itself. It is a function, not a component.

## When to use
- Saved, sent, copied.
- Deleted, with Undo.

## When NOT to use
- An error people must act on → `Alert`.
- An error of one field → `errorText` of `Field`.
- A decision → `BottomSheet`.

## Anatomy
`[icon or spinner] title and description [action]`, at the top of the screen above everything.

## Variants & props
Variants: none.

The function takes one object:

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `title` | `string` | required | Title Text | |
| `description` | `string` | none | Description + Description Text | |
| `type` | `'default' \| 'success' \| 'info' \| 'warning' \| 'error' \| 'loading'` | `'default'` | Icon | Chooses the icon |
| `action` | `{ label: string; onPress: () => void; variant?: 'default' \| 'secondary' }` | none | Action | One short action, such as Undo. |
| `duration` | `number` | none | none | Milliseconds. By default 4 seconds, 8 with an action. `loading` stays until it is replaced or dismissed. |

`action`: `{ label, onPress, variant? }`, where `variant` is `'default'` or `'secondary'`.

Allowed values of type: default, success, info, warning, error, loading.

| Value | Meaning |
|---|---|
| `default` | No icon. |
| `success` | It worked. |
| `info` | Something to know. |
| `warning` | It worked, but not completely. |
| `error` | It failed and people need not do anything about it now. |
| `loading` | A spinner. It stays until it is replaced or dismissed. |

Allowed values of Figma State: default, focus.

| Figma value | In code |
|---|---|
| `default` | How it looks. |
| `focus` | Not needed on a phone. |

`toast()` returns an id. `toast.dismiss(id)` hides that message, `toast.dismiss()` any.

Do NOT use: `message`, `variant`, `position`, `"destructive"` — they don't exist.

## Invalid combinations
- `type="loading"` with `duration` — MUST NOT be used together: the message could disappear before the work is done. Checked by: manual (review by hand).

## Behavior
- One is visible at a time. The next one replaces it.
- It stays 4 seconds, 8 with an action, and four times longer with a screen reader on.
- A swipe up hides it.
- It works anywhere under `MobileUIProvider`, also outside components. It is drawn above sheets, but not above a native modal.

## Touch
- The action has a touch area of 48. It is at the top, so it does not cover the bottom navigation.

## Accessibility
- MUST NOT carry anything people need later. It disappears. Checked by: manual (review by hand).
- iOS and Android read it by themselves.

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Swipe the toast | Dismisses it. |
| VoiceOver escape (two-finger Z) | Dismisses it. |
| Double tap (VoiceOver, TalkBack) | On its action button: calls the action and dismisses it. |

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.popover` | `bg-popover` | Surface of small floating layers: toasts and chart tooltips. A Bottom Sheet uses background. |
| `color.popover-foreground` | `text-popover-foreground` | Text and icons in toasts and chart tooltips. |
| `color.primary` | `bg-primary` | The one main action and the chosen state: default Button, Floating Button, checked Checkbox, Radio and Switch, active tab, border of a focused field. |
| `color.primary-foreground` | `text-primary-foreground` | Text and icons on a primary fill. |
| `color.secondary` | `bg-secondary` | Fill of controls of lower importance: secondary Button and Badge. |
| `color.secondary-foreground` | `text-secondary-foreground` | Text and icons on a secondary fill. |
| `color.muted-foreground` | `text-muted-foreground` | Supporting text: descriptions, help text, placeholders, dates, inactive tabs. |
| `color.border` | `border-border` | Dividing lines and outlines of things that are not form controls: Divider, Card, Table, Accordion, bars. |
| `font.sans-medium` | `font-sans-medium` | Medium weight: labels, buttons, small text. |
| `text.xs` | `text-xs` | Badges, tab labels under icons, raised field labels, captions in charts. |
| `text.sm` | `text-sm` | Default interface text: labels, buttons, fields, list rows, help text. |
| `radius.md` | `rounded-md` | Default controls: buttons, fields, toggles, toasts, images, Skeleton. |
| `shadow.toast` | `shadow-toast` | Toasts only. |

## Content
- Title: two to four words about what happened: "Expense deleted". Action: one word.

## Examples
### Correct
```tsx
<Button buttonText="Delete" variant="destructive" onPress={() => {
  remove(id);
  toast({ title: 'Expense deleted', action: { label: 'Undo', onPress: restore } });
}} />
```
### Incorrect
```tsx
toast('Saved');                                              // WHY: it takes an object: toast({ title: 'Saved' })
toast({ type: 'error', title: 'Payment failed' });           // WHY: people must act on it, so it must stay: use Alert
<Toast title="Saved" />                                      // WHY: there is no such component
```

## Agent rules
- MUST offer Undo after deleting something that can be returned. Checked by: manual (review by hand).
- MUST dismiss or replace a `loading` message when the work ends, also when it fails. Checked by: manual (review by hand).
- SHOULD NOT confirm what people can see by themselves, such as a switch that moved. Checked by: manual (review by hand).

## Related
Use instead:
- Use Alert instead when the message must stay.

Not in this system: `Toast`, `Toaster`, `Snackbar`, `Sonner`, `useToast`, `ToastMessage`, `Notification`, `SnackbarMessage` — use `toast()`. `MobileUIProvider` draws it.
