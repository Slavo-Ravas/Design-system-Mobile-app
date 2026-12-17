---
name: toast
import: "import { toast } from '@vacuumlabs/mobile-ui'"
group: Feedback
figma-node: "18482:48401"
aliases: snackbar, sonner, notification, confirmation, undo
spec-version: 1
---

# toast()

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
- `default` — no icon.
- `success` — it worked.
- `info` — something to know.
- `warning` — it worked, but not completely.
- `error` — it failed and people need not do anything about it now.
- `loading` — a spinner. It stays until it is replaced or dismissed.

Allowed values of Figma State: default, focus.
- `default` — how it looks.
- `focus` — not needed on a phone.

`toast()` returns an id. `toast.dismiss(id)` hides that message, `toast.dismiss()` any.

Do NOT use: `message`, `variant`, `position`, `"destructive"` — they don't exist.

## Invalid combinations
- `type="loading"` with `duration` — MUST NOT be used together: the message could disappear before the work is done.

## Behavior
- One is visible at a time. The next one replaces it.
- It stays 4 seconds, 8 with an action, and four times longer with a screen reader on.
- A swipe up hides it.
- It works anywhere under `MobileUIProvider`, also outside components. It is drawn above sheets, but not above a native modal.

## Touch
- The action has a touch area of 48. It is at the top, so it does not cover the bottom navigation.

## Accessibility
- MUST NOT carry anything people need later. It disappears. Checked by: review (by hand).
- iOS and Android read it by themselves.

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
- MUST offer Undo after deleting something that can be returned. Checked by: review (by hand).
- MUST dismiss or replace a `loading` message when the work ends, also when it fails. Checked by: review (by hand).
- SHOULD NOT confirm what people can see by themselves, such as a switch that moved.

## Related
Use instead:
- Use Alert instead when the message must stay.

Not in this system: `Toast`, `Toaster`, `Snackbar`, `Sonner`, `useToast` — use `toast()`. `MobileUIProvider` draws it.
