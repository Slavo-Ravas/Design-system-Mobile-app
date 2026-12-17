---
name: Checkbox
import: "import { Checkbox, CheckboxGroup } from '@vacuumlabs/mobile-ui'"
group: Forms
figma-node: "46:112"
aliases: tick box, agree to terms, multiple choice, check list
spec-version: 3
---

# Checkbox

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
An answer yes or no that is sent with a form. `CheckboxGroup` names several that belong together.

## When to use
- Agreeing with terms.
- Choosing any number of a few options.

## When NOT to use
- A setting that applies at once → `Switch`.
- Exactly one of several options → `RadioButton`.
- Many options → `Combobox` with `multiple`.

## Anatomy
A square, a label and a description, all one touch target. `box` puts them in a frame.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `checked` | `boolean` | required | Checked | |
| `onCheckedChange` | `(checked: boolean) => void` | required | none | Gets the new state |
| `label` | `string` | none | Show Label + Label | Leave out only when the text is elsewhere |
| `description` | `string` | none | Show Description + Description | |
| `box` | `boolean` | none | Box | Puts the whole row in a bordered box that is highlighted when on. |
| `controlPosition` | `'left' \| 'right'` | none | Checkbox | Side of the control. |
| `disabled` | `boolean` | none | State=disabled | |
| `accessibilityLabel` | `string` | none | none | Required without `label` |
| `className` | `string` | none | none | Position in the layout only |

It also takes `testID`, `onFocus`, `onBlur` and `accessibilityHint`.

Allowed values of controlPosition: left, right.

| Value | Meaning | Figma value |
|---|---|---|
| `left` | Before the label. The usual place. | `left` |
| `right` | After the label, in lists where the texts should line up. | `right` |

Allowed values of Figma Checked: false, true.

| Figma value | In code |
|---|---|
| `false` | No prop. |
| `true` | The `checked` prop. |

Allowed values of Figma State: default, disabled, pressed.

| Figma value | In code |
|---|---|
| `default` | No prop. |
| `disabled` | The `disabled` prop. |
| `pressed` | No prop, the code handles it. |

Allowed values of Figma Checkbox: left, right.

| Figma value | In code |
|---|---|
| `left` | `controlPosition="left"`. |
| `right` | `controlPosition="right"`. |

Allowed values of Figma Box: false, true.

| Figma value | In code |
|---|---|
| `false` | No prop. |
| `true` | The `box` prop. |

Do NOT use: `value`, `onChange`, `indeterminate`, `error`, `defaultChecked` — they don't exist.

`CheckboxGroup`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `accessibilityLabel` | `string` | required | none | The question the checkboxes answer |
| `children` | `ReactNode` | required | Checkbox 1 to Checkbox 6 | Checkboxes |
| `className` | `string` | none | none | Position in the layout only |

## Invalid combinations
- `description` without `label` — MUST NOT be used together: the description would not be shown. Checked by: manual (review by hand).
- Checkboxes with and without `box` in one group — MUST NOT be used together: they would look like different things. Checked by: manual (review by hand).

## Behavior
- It does not keep its state. The screen passes `checked` and changes it in `onCheckedChange`.
- A `box` is highlighted when it is checked.
- It has no error look. Write the error in an `Alert` or a text under it.

## Touch
- The whole row can be pressed, not only the square. A small row gets a larger touch area.
- `CheckboxGroup` sets the space between rows.

## Accessibility
- MUST have a `label` or an `accessibilityLabel`. Checked by: automated (TypeScript, in `npm run check`).
- MUST name a group with `accessibilityLabel`. Checked by: automated (TypeScript, in `npm run check`).
- Screen readers read the label, "checkbox" and whether it is checked. The description is read as a hint.

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Double tap (VoiceOver, TalkBack) | Checks or unchecks it (`onCheckedChange`). |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and checks or unchecks it. The component adds no keys of its own. |

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.primary` | `bg-primary`, `border-primary` | The one main action and the chosen state: default Button, Floating Button, checked Checkbox, Radio and Switch, active tab, border of a focused field. |
| `color.primary-foreground` | `text-primary-foreground` | Text and icons on a primary fill. |
| `color.input` | `border-input` | Outline of form controls and of the outline Button. |
| `color.field` | `bg-field` | Background inside form controls and the outline Button. |
| `radius.md` | `rounded-md` | Default controls: buttons, fields, toggles, toasts, images, Skeleton. |
| `shadow.xs` | `shadow-xs` | Form controls and outline buttons that sit on the screen. |

## Content
- Say what happens when it is checked: "Send me news", never "Do not send me news".

## Examples
### Correct
```tsx
<Checkbox label="I agree with the terms" checked={agreed} onCheckedChange={setAgreed} />
<CheckboxGroup accessibilityLabel="Documents to send">
  <Checkbox box label="Invoice" description="PDF, 1 page" checked={invoice} onCheckedChange={setInvoice} />
  <Checkbox box label="Delivery note" checked={note} onCheckedChange={setNote} />
</CheckboxGroup>
```
### Incorrect
```tsx
<Checkbox label="Dark mode" checked={dark} onCheckedChange={setDark} />   // WHY: it applies at once, so it is a Switch
<Checkbox checked={agreed} /><Text>I agree</Text>                         // WHY: the text is not part of the touch target or the name
```

## Agent rules
- MUST NOT have an agreement checked in advance. Checked by: manual (review by hand).
- SHOULD show the group's question as visible text above it too. Checked by: manual (review by hand).

## Related
Use instead:
- Use Switch instead when the change applies at once.
- Use RadioButton instead when only one option can be chosen.
- Use Combobox instead when there are more than about seven options.

Not in this system: `CheckboxItem`, `CheckList`, `CheckboxField` — use `Checkbox` in a `CheckboxGroup`.
