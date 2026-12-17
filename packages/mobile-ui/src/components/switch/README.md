---
name: Switch
import: "import { Switch, SwitchGroup } from '@vacuumlabs/mobile-ui'"
group: Forms
figma-node: "60:450"
aliases: toggle, on off, setting, preference
spec-version: 3
---

# Switch

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
Turns a setting on or off at once. `SwitchGroup` names several that belong together.

## When to use
- Settings, such as notifications or dark mode.

## When NOT to use
- An answer that is sent with a form → `Checkbox`.
- One of several options → `RadioButton`.
- A filter above a list → `Chip`.

## Anatomy
A track with a thumb, a label and a description, all one touch target. `box` puts them in a frame.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `checked` | `boolean` | required | Active | |
| `onCheckedChange` | `(checked: boolean) => void` | required | none | Gets the new state |
| `label` | `string` | none | Show Label + Label | Leave out only when the text is elsewhere |
| `description` | `string` | none | Show Description + Description | |
| `box` | `boolean` | none | Type=box | Puts the whole row in a bordered box that is highlighted when on. |
| `controlPosition` | `'left' \| 'right'` | none | Toggle | Side of the control. |
| `disabled` | `boolean` | none | none | |
| `accessibilityLabel` | `string` | none | none | Required without `label` |
| `className` | `string` | none | none | Position in the layout only |

It also takes `testID`, `onFocus`, `onBlur` and `accessibilityHint`.

Allowed values of controlPosition: left, right.

| Value | Meaning | Figma value |
|---|---|---|
| `left` | Before the label. | `left` |
| `right` | After the label, as in the settings of the phone. | `right` |

Allowed values of Figma Active: false, true.

| Figma value | In code |
|---|---|
| `false` | No prop. |
| `true` | The `checked` prop. |

Allowed values of Figma Type: default, box.

| Figma value | In code |
|---|---|
| `default` | No prop. |
| `box` | The `box` prop. |

Allowed values of Figma Toggle: left, right.

| Figma value | In code |
|---|---|
| `left` | `controlPosition="left"`. |
| `right` | `controlPosition="right"`. |

Do NOT use: `value`, `onValueChange`, `size`, `loading` — they don't exist.

`SwitchGroup`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `accessibilityLabel` | `string` | required | none | What the settings have in common |
| `children` | `ReactNode` | required | Switch 1 to Switch 6 | Switches |
| `className` | `string` | none | none | Position in the layout only |

## Invalid combinations
- A switch with a Save button — MUST NOT be used together: a switch applies at once. Use `Checkbox`. Checked by: manual (review by hand).
- `description` without `label` — MUST NOT be used together: the description would not be shown. Checked by: manual (review by hand).

## Behavior
- It does not keep its state. The screen passes `checked` and changes it in `onCheckedChange`.
- Change it at once, and return it back with a `toast()` when saving fails.
- With reduced motion the thumb moves without animation.

## Touch
- The whole row can be pressed, not only the track. `SwitchGroup` sets the space between rows.

## Accessibility
- MUST have a `label` or an `accessibilityLabel`. Checked by: automated (TypeScript, in `npm run check`).
- MUST name a group with `accessibilityLabel`. Checked by: automated (TypeScript, in `npm run check`).
- Screen readers read the label, "switch" and whether it is on. The description is read as a hint.

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Double tap (VoiceOver, TalkBack) | Turns it on or off (`onCheckedChange`). |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and turns it on or off. The component adds no keys of its own. |

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.background` | `bg-background` | Canvas of a screen and of the bars, sheets and tables that sit on it. |
| `color.primary` | `bg-primary` | The one main action and the chosen state: default Button, Floating Button, checked Checkbox, Radio and Switch, active tab, border of a focused field. |
| `color.switch-track` | `bg-switch-track` | Track of a Switch that is off. |
| `radius.lg` | `rounded-lg` | Boxes: Tabs, boxed Radio and Switch rows, Calendar, Chart Card, Code block. |
| `shadow.lg` | `shadow-lg` | Things that float: Floating Button, chart tooltip, Switch thumb. |

## Content
- Name the thing, not the action: "Notifications", not "Turn on notifications".

## Examples
### Correct
```tsx
<SwitchGroup accessibilityLabel="Notifications">
  <Switch label="Payments" description="When money arrives" controlPosition="right" checked={payments} onCheckedChange={setPayments} />
  <Switch label="News" controlPosition="right" checked={news} onCheckedChange={setNews} />
</SwitchGroup>
```
### Incorrect
```tsx
<Switch value={dark} onValueChange={setDark} />             // WHY: that is React Native; here it is checked and onCheckedChange, with a label
<Switch label="I agree with the terms" />                   // WHY: consent is sent with the form, use Checkbox
```

## Agent rules
- MUST apply the change at once, without a Save button. Checked by: manual (review by hand).
- SHOULD use `controlPosition="right"` in a list of settings. Checked by: manual (review by hand).

## Related
Use instead:
- Use Checkbox instead when the answer is sent with a form.
- Use Toggle instead when it is a button in a toolbar.

Not in this system: `SwitchItem`, `SettingsRow`, `ToggleSwitch`, `SwitchField` — use `Switch` with `label` and `description`.
