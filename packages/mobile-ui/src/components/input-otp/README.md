---
name: InputOTP
import: "import { InputOTP } from '@vacuumlabs/mobile-ui'"
group: Forms
figma-node: "81:141"
aliases: one-time code, verification code, PIN, SMS code, 2FA
spec-version: 3
---

# InputOTP

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
A short code from an SMS, an email or an authenticator app, one box for each digit.

## When to use
- Verifying a phone number or signing in with a code.

## When NOT to use
- Passwords or codes with letters → `Input`.
- Codes of an unknown length → `Input`.

## Anatomy
One box for each digit, drawn over one hidden input.

## Variants & props
Variants: digitsOnly, simple, withSeparator, withSpacing.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `value` | `string` | required | none | |
| `onValueChange` | `(value: string) => void` | required | none | |
| `onComplete` | `(value: string) => void` | none | none | Called once when the last digit is there |
| `length` | `number` | `6` | none | Number of digits |
| `variant` | `'digitsOnly' \| 'simple' \| 'withSeparator' \| 'withSpacing'` | `'digitsOnly'` | Variant | `digitsOnly` joins all slots, `simple` splits them by three, `withSeparator` by two, `withSpacing` separates each. |
| `disabled` | `boolean` | none | none | |
| `error` | `boolean` | none | none | Only the look. Inside a `Field` it is set by `errorText` |
| `autoFocus` | `boolean` | none | none | |
| `accessibilityLabel` | `string` | none | none | |
| `accessibilityHint` | `string` | none | none | |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of variant: digitsOnly, simple, withSeparator, withSpacing.

| Value | Meaning | Figma value |
|---|---|---|
| `digitsOnly` | All boxes joined. | `digits-only` |
| `simple` | Groups of three with a dash between them. | `simple` |
| `withSeparator` | Groups of two with a dash between them. | `with-separator` |
| `withSpacing` | Every box on its own. | `with-spacing` |

Do NOT use: `maxLength`, `onChange`, `onChangeText`, `pattern` — they don't exist.

## Invalid combinations
- `disabled` with `autoFocus` — MUST NOT be used together: the keyboard would open for nothing. Checked by: manual (review by hand).

## Behavior
- It keeps only digits, also from pasted text.
- iOS and Android offer the code from the SMS above the keyboard.
- `onComplete` can send the code by itself. Keep a button too, for trying again.

## Touch
- A press on any box opens the keyboard. The boxes are one touch target.

## Accessibility
- MUST have a `Field` with a `label` around it, or its own `accessibilityLabel`. Checked by: assisted (screen-reader check `scripts/a11y-check.mjs`, then review by hand).
- Screen readers read one input, not six.

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Typing (on-screen keyboard) | Fills the slots. The numeric keyboard opens; anything but digits is ignored and typing stops at `length`. |
| Code from a text message | Both systems offer it above the keyboard (`textContentType="oneTimeCode"`); one tap fills every slot. Pasting works the same. |
| Delete (backspace) | Removes the last digit. |
| The last digit | Calls `onComplete` with the whole code. |

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.primary` | `border-primary` | The one main action and the chosen state: default Button, Floating Button, checked Checkbox, Radio and Switch, active tab, border of a focused field. |
| `color.destructive` | `border-destructive` | Error as text, icon or border: error text of a field, its border, Error Alert. For a filled red button or badge use destructive-fill. |
| `color.input` | `border-input` | Outline of form controls and of the outline Button. |
| `color.field` | `bg-field`, `text-field` | Background inside form controls and the outline Button. |
| `text.sm` | `text-sm` | Default interface text: labels, buttons, fields, list rows, help text. |
| `shadow.xs` | `shadow-xs` | Form controls and outline buttons that sit on the screen. |
| `size.control` | `min-h-control` | Smallest visible height of fields, selects and medium text buttons. |

## Content
- Say where the code went: "We sent a code to +421 900 …".

## Examples
### Correct
```tsx
<Field label="Code from the SMS" errorText={codeError}>
  <InputOTP value={code} onValueChange={setCode} onComplete={verify} autoFocus />
</Field>
```
### Incorrect
```tsx
<InputOTP value={password} onValueChange={setPassword} />   // WHY: it shows the digits and drops letters
<Input maxLength={1} />                                      // WHY: six separate inputs break pasting and screen readers
```

## Agent rules
- MUST offer "Send again" near it. Checked by: manual (review by hand).
- SHOULD keep the wrong code and show `errorText`, so people can correct one digit. Checked by: manual (review by hand).

## Related
Use instead:
- Use Input instead when the code has letters or no fixed length.

Not in this system: `PinInput`, `OTPInput`, `CodeInput` — use `InputOTP`.

Works with: `Field`.
