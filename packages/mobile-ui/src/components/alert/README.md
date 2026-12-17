---
name: Alert
import: "import { Alert } from '@vacuumlabs/mobile-ui'"
group: Feedback
figma-node: "26:160"
aliases: banner, warning, error message, notice, inline message, callout
spec-version: 2
---

# Alert

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
A message that stays on the screen until its reason is gone.

## When to use
- A failed request, a warning or a result that concerns the whole screen or a section.

## When NOT to use
- An error of one field → `errorText` of `Field`.
- Confirming what just happened → `toast()`.
- A decision people must make → `BottomSheet`.
- Nothing to show → `Empty`.

## Anatomy
`icon, title and description, [button]`.

## Variants & props
Variants: default, success, warning, error, info.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `variant` | `'default' \| 'success' \| 'warning' \| 'error' \| 'info'` | `'default'` | Variant | |
| `title` | `string` | none | Title | |
| `description` | `string` | none | Description | |
| `icon` | `LucideIcon \| false` | none | Icon + Icon Name | Each variant has its own icon. Pass another one, or `false` for none. |
| `buttonText` | `string` | none | Button | One action, such as "Try again" |
| `onButtonPress` | `() => void` | none | none | |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of variant: default, success, warning, error, info.
- `default` — neutral information.
- `success` — something worked and the result stays important.
- `warning` — something may go wrong.
- `error` — something failed.
- `info` — a tip or a change people should know about.

Do NOT use: `children`, `onClose`, `message`, `"destructive"`, `"danger"` — they don't exist.

## Invalid combinations
- Two alerts of different variants above each other — MUST NOT be used together: show the more serious one.

## Behavior
- It has no cross. The screen removes it when the reason is gone.
- Each variant has its own icon.
- It is not the system dialog. `Alert.alert()` is imported from `react-native`, under another name.

## Touch
- Its button is a small `Button` with a touch area of 48.

## Accessibility
- MUST say the kind of message in words too, because the color alone is not read. Checked by: review (by hand).
- TalkBack reads a new alert by itself. On iOS call `AccessibilityInfo.announceForAccessibility` when it appears after an action.
- Text on `success`, `warning` and `info` is below the contrast minimum, as in Figma. Keep it short and repeat what is essential elsewhere.

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Double tap (VoiceOver, TalkBack) | Calls `onButtonPress`. |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and presses it. The component adds no keys of its own. |

The alert itself is not focusable. Only its button (`buttonText`) takes input.

## Content
- Title: what happened. Description: what to do next. No "Oops" and no error codes.

## Examples
### Correct
```tsx
<Alert variant="error" title="Payment failed" description="Check the card and try again." />
<Alert variant="error" title="Expenses did not load" buttonText="Try again" onButtonPress={refetch} />
```
### Incorrect
```tsx
<Alert variant="success" title="Saved" />                 // WHY: a short confirmation is a toast()
<Alert variant="error" title="Enter your email" />        // WHY: an error of one field is errorText of Field
```

## Agent rules
- MUST offer a way out when a request failed, usually `buttonText="Try again"`. Checked by: review (by hand).
- MUST be placed above the content it concerns. Checked by: review (by hand).
- SHOULD have at most one on a screen. Checked by: review (by hand).

## Related
Use instead:
- Use Field instead when the problem is in one field.
- Use Empty instead when nothing failed, there is only nothing to show.
- Use BottomSheet instead when people must decide before they continue.

Not in this system: `Banner`, `AlertTitle`, `AlertDescription`, `InlineMessage`, `Callout`, `AlertBanner`, `AlertBox`, `InfoBanner`, `ErrorBanner`, `Notice` — use `Alert` with `title` and `description`.
