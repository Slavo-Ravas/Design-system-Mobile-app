---
name: Alert
import: "import { Alert } from '@vacuumlabs/mobile-ui'"
group: Feedback
figma-node: "26:160"
aliases: banner, warning, error message, notice, inline message, callout
spec-version: 3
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

| Value | Meaning | Figma value |
|---|---|---|
| `default` | Neutral information. | `default` |
| `success` | Something worked and the result stays important. | `success` |
| `warning` | Something may go wrong. | `warning` |
| `error` | Something failed. | `error` |
| `info` | A tip or a change people should know about. | `info` |

Do NOT use: `children`, `onClose`, `message`, `"destructive"`, `"danger"` — they don't exist.

## Invalid combinations
- Two alerts of different variants above each other — MUST NOT be used together: show the more serious one. Checked by: manual (review by hand).

## Behavior
- It has no cross. The screen removes it when the reason is gone.
- Each variant has its own icon.
- It is not the system dialog. `Alert.alert()` is imported from `react-native`, under another name.

## Touch
- Its button is a small `Button` with a touch area of 48.

## Accessibility
- MUST say the kind of message in words too, because the color alone is not read. Checked by: manual (review by hand).
- TalkBack reads a new alert by itself. On iOS call `AccessibilityInfo.announceForAccessibility` when it appears after an action.
- Text on `success`, `warning` and `info` is below the contrast minimum, as in Figma. Keep it short and repeat what is essential elsewhere.

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Double tap (VoiceOver, TalkBack) | Calls `onButtonPress`. |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and presses it. The component adds no keys of its own. |

The alert itself is not focusable. Only its button (`buttonText`) takes input.

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.background` | `bg-background` | Canvas of a screen and of the bars, sheets and tables that sit on it. |
| `color.foreground` | `text-foreground` | Default color of text and icons. |
| `color.card` | `bg-card` | Surface of a Card and of Carousel slides. |
| `color.muted-foreground` | `text-muted-foreground` | Supporting text: descriptions, help text, placeholders, dates, inactive tabs. |
| `color.destructive` | `border-destructive`, `text-destructive` | Error as text, icon or border: error text of a field, its border, Error Alert. For a filled red button or badge use destructive-fill. |
| `color.border` | `border-border` | Dividing lines and outlines of things that are not form controls: Divider, Card, Table, Accordion, bars. |
| `color.success` | `border-success`, `text-success` | Something went well: Success Badge, text and border of the Success Alert. White text on it has low contrast, so never small essential text. |
| `color.success-foreground` | `bg-success-foreground` | Text on a success fill and the pale background of the Success Alert. |
| `color.warning` | `border-warning`, `text-warning` | Needs attention but nothing failed: Warning Badge, text and border of the Warning Alert. White text on it has low contrast, so never small essential text. |
| `color.warning-foreground` | `bg-warning-foreground` | Text on a warning fill and the pale background of the Warning Alert. |
| `color.info` | `border-info`, `text-info` | Neutral information: Info Badge, text and border of the Info Alert. White text on it has low contrast, so never small essential text. |
| `color.info-foreground` | `bg-info-foreground` | Text on an info fill and the pale background of the Info Alert. |
| `color.destructive-surface` | `bg-destructive-surface` | Pale background of the Error Alert. |
| `text.sm` | `text-sm` | Default interface text: labels, buttons, fields, list rows, help text. |
| `radius.2xl` | `rounded-2xl` | Alerts and the top corners of a Bottom Sheet. |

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
- MUST offer a way out when a request failed, usually `buttonText="Try again"`. Checked by: manual (review by hand).
- MUST be placed above the content it concerns. Checked by: manual (review by hand).
- SHOULD have at most one on a screen. Checked by: manual (review by hand).

## Related
Use instead:
- Use Field instead when the problem is in one field.
- Use Empty instead when nothing failed, there is only nothing to show.
- Use BottomSheet instead when people must decide before they continue.

Not in this system: `Banner`, `AlertTitle`, `AlertDescription`, `InlineMessage`, `Callout`, `AlertBanner`, `AlertBox`, `InfoBanner`, `ErrorBanner`, `Notice` — use `Alert` with `title` and `description`.
