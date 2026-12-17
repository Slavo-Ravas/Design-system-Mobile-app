---
name: Field
import: "import { Field, FieldSeparator } from '@vacuumlabs/mobile-ui'"
group: Forms
figma-node: "18684:15220"
aliases: form field, label, helper text, error message, validation
spec-version: 3
---

# Field

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
Gives a form control its label, help and error, on screen and for screen readers. `FieldSeparator` divides a form.

## When to use
- Around every input, select, combobox, date or time picker in a form.
- `FieldSeparator`: between two ways to do the same thing, such as signing in with email or with Google.

## When NOT to use
- Around a checkbox, radio or switch, which have their own label → `Checkbox`, `RadioButton`, `Switch`.
- A problem of the whole form → `Alert`.

## Anatomy
Label with an optional link on the right, the control, then the description or the error.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `children` | `ReactNode` | required | Input Type | One control |
| `label` | `string` | none | Label + Label Text | |
| `description` | `string` | none | Description + Helper Text | Help under the control. Hidden while there is an error. |
| `errorText` | `string` | none | Data Invalid=true | What is wrong and how to fix it. Turns the field red. |
| `disabled` | `boolean` | `false` | none | |
| `linkText` | `string` | none | Link + Link Text | A link on the right of the label, such as "Forgot your password?". |
| `onLinkPress` | `() => void` | none | none | Give it together with `linkText` |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of Figma Data Invalid: false, true.

| Figma value | In code |
|---|---|
| `false` | No `errorText`. |
| `true` | `errorText`. |

Do NOT use: `error`, `helperText`, `required`, `hint`, `name` — they don't exist.

`FieldSeparator`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `text` | `string` | none | Show Text + Text | |
| `className` | `string` | none | none | Position in the layout only |

## Invalid combinations
- `label` with an `accessibilityLabel` on the control inside — MUST NOT be used together: the two names would differ. Checked by: manual (review by hand).
- `Field` around `InputComplex` with a `label` on both — MUST NOT be used together: `InputComplex` has its label inside. Checked by: manual (review by hand).

## Behavior
- The control inside gets the label, description, error and `disabled` from the field. Do not repeat them.
- `errorText` takes the place of `description`, so the form does not get longer twice. The error is announced when it appears.
- It does not check anything. The app decides when to show an error.

## Touch
- The control has its own touch area. The link has a larger one around its text.

## Accessibility
- MUST give every field a `label`. A placeholder disappears while typing and is not a label. Checked by: assisted (screen-reader check `scripts/a11y-check.mjs`, then review by hand).
- MUST write the problem in `errorText`, not only color the control with `error`. Checked by: manual (review by hand).
- The link is read as a link.

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Double tap (VoiceOver, TalkBack) | On the link: calls `onLinkPress`. |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and presses it. The component adds no keys of its own. |

The field itself is not focusable; the control inside keeps its own input. Only the link (`linkText`) takes input.

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.muted-foreground` | `text-muted-foreground` | Supporting text: descriptions, help text, placeholders, dates, inactive tabs. |
| `color.destructive` | `text-destructive` | Error as text, icon or border: error text of a field, its border, Error Alert. For a filled red button or badge use destructive-fill. |
| `text.sm` | `text-sm` | Default interface text: labels, buttons, fields, list rows, help text. |

## Content
- Label: one to three words, a noun, without a colon: "Work email".
- Error: say what to do: "Enter an email with @", not "Invalid value".
- Mark the optional fields, "Phone (optional)", when most are required.

## Examples
### Correct
```tsx
<Field label="Email" description="We send the receipt here." errorText={emailError}>
  <Input value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
</Field>
<Field label="Password" linkText="Forgot it?" onLinkPress={reset}>
  <Input value={password} onChangeText={setPassword} secureTextEntry />
</Field>
<FieldSeparator text="or" />
```
### Incorrect
```tsx
<Input placeholder="Email" />                                   // WHY: the only name disappears while typing
<Field label="Email" error="Wrong"><Input /></Field>            // WHY: the prop is errorText
<Field label="Terms"><Checkbox label="I agree" /></Field>       // WHY: Checkbox has its own label
```

## Agent rules
- MUST put every text input, select and picker of a form in a `Field`. Checked by: manual (review by hand).
- MUST show the error after leaving the field or sending the form, never while typing the first characters. Checked by: manual (review by hand).
- SHOULD keep the same space between all fields of a form. Checked by: manual (review by hand).

## Related
Use instead:
- Use InputComplex instead when the label has to be inside the input.
- Use Alert instead when the problem is not about one field.

Not in this system: `FormField`, `FormItem`, `FormMessage`, `Label`, `HelperText`, `Tooltip` — use `Field` with `label`, `description` and `errorText`.

Works with: `Input`, `InputOTP`, `Textarea`, `Select`, `Combobox`, `DatePicker`, `TimePicker`. `Slider` can be inside too, but it takes neither the name nor `disabled` from the field.
