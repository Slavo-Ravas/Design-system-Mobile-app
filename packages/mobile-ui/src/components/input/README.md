---
name: Input
import: "import { Input, InputAddonButton, InputCheck } from '@vacuumlabs/mobile-ui'"
group: Forms
figma-node: "18672:226415"
aliases: text field, text input, email, password, number, addon, prefix, suffix
spec-version: 2
---

# Input

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
One line of text typed by a person. `InputAddonButton` is a small button inside it, `InputCheck` a mark that the value is right.

## When to use
- Names, emails, passwords, amounts, codes of any length.

## When NOT to use
- Several lines → `Textarea`.
- A code from an SMS → `InputOTP`.
- Searching → `SearchInput`.
- A date or time → `DatePicker`, `TimePicker`.
- A value from a list → `Select`.

## Anatomy
`[leftAddon] text or placeholder [rightAddon]`. An addon is an `Icon`, a `Text`, an `InputAddonButton`, `InputCheck` or a `Spinner`.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `disabled` | `boolean` | none | State=disabled | Inside a `Field` it is set by the field |
| `error` | `boolean` | none | State=error | Only the look. Inside a `Field` it is set by `errorText` |
| `ref` | `Ref<InputRef>` | none | none | |
| `leftAddon` | `ReactNode` | none | Addon 1, Addon 2 | An icon or a short text |
| `rightAddon` | `ReactNode` | none | Addon 3, Addon 4 | An icon, a short text or an `InputAddonButton` |
| `className` | `string` | none | none | Position in the layout only |

It also takes the props of `TextInput`, such as `value`, `onChangeText`, `placeholder`, `keyboardType` and `secureTextEntry`. Not `editable`, `multiline` and `placeholderTextColor`.

Allowed values of Figma State: default, active, filled, disabled, error.
- `default` — no prop.
- `active` — no prop, the code handles it while typing.
- `filled` — a `value`.
- `disabled` — the `disabled` prop.
- `error` — `errorText` of the `Field` around it.

Do NOT use: `type`, `label`, `onValueChange`, `size`, `icon` — they don't exist.

`InputAddonButton`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `onPress` | `() => void` | required | none | |
| `variant` | `'secondary' \| 'outline' \| 'ghost'` | `'secondary'` | Variant | |
| `disabled` | `boolean` | `false` | State=disabled | |
| `buttonText` | `string` | none | Button Text | Leave out for an icon alone |
| `leftIcon` | `LucideIcon` | none | Show Left Icon + Left Icon | Pass the component, not an element |
| `accessibilityLabel` | `string` | none | none | Required without `buttonText` |

Allowed values of variant: secondary, outline, ghost.
- `secondary` — filled with the quiet color.
- `outline` — with a border.
- `ghost` — without a background, best for an icon.

Allowed values of Figma State: default, pressed, disabled.
- `default` — no prop.
- `pressed` — no prop, the code handles it.
- `disabled` — the `disabled` prop.

`InputCheck`

It has no props. Screen readers skip it.

## Invalid combinations
- `disabled` with `error` — MUST NOT be used together: people cannot fix a field they cannot change.

## Behavior
- At least 48 high. It grows with large system text.
- The border changes its color while people type in it and when there is an error.
- `ref` gives `focus()`, for moving to the next field.

## Touch
- A press anywhere in the box starts typing, except on an addon button.
- `InputAddonButton` has a touch area 12 points larger on each side. Put at most one on each side.

## Accessibility
- MUST have a `Field` with a `label` around it, or its own `accessibilityLabel`. Checked by: screen-reader check `scripts/a11y-check.mjs` and review (by hand).
- MUST give an addon button without text an `accessibilityLabel`, such as "Show password". Checked by: TypeScript.
- SHOULD set `autoComplete` and `textContentType`, so the phone offers saved data. Checked by: review (by hand).
- SHOULD say "valid" in words too when `InputCheck` matters, because it is not read. Checked by: review (by hand).

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Typing (on-screen keyboard) | Edits the value. The screen picks the keyboard with `keyboardType` or `inputMode` (`email-address`, `numeric`, `phone-pad`) and autofill with `textContentType` and `autoComplete`. |
| Return (on-screen keyboard) | Its label and action come from the screen: `returnKeyType="next"` with `onSubmitEditing` that focuses the next field, `"done"` or `"go"` with one that submits. Without them Return closes the keyboard. |
| Tap on the field or its label area | Focuses the input and opens the keyboard. |
| Inside a `BottomSheet` | The sheet rises above the keyboard and returns when the keyboard closes. |
| Double tap (VoiceOver, TalkBack) | On `InputAddonButton`: calls its `onPress`. `InputCheck` takes no input. |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and focuses the input or presses the addon button. The component adds no keys of its own. |

## Content
- The placeholder is an example, "name@company.com", not an instruction.

## Examples
### Correct
```tsx
<Field label="Amount">
  <Input value={amount} onChangeText={setAmount} keyboardType="decimal-pad" rightAddon={<Text variant="muted">EUR</Text>} />
</Field>
<Field label="Password">
  <Input
    value={password}
    onChangeText={setPassword}
    secureTextEntry={!visible}
    rightAddon={<InputAddonButton variant="ghost" leftIcon={Eye} accessibilityLabel="Show password" onPress={show} />}
  />
</Field>
```
### Incorrect
```tsx
<Input type="email" />                                // WHY: that is the web; use keyboardType="email-address"
<Input editable={false} />                            // WHY: use disabled, which also changes the look and the announcement
<TextInput className="border p-3" />                  // WHY: a hand-made input has no states, label or error
```

## Agent rules
- MUST set `keyboardType`, and `autoCapitalize="none"` for emails and codes. Checked by: review (by hand).
- SHOULD set `returnKeyType="next"` and move to the next field in `onSubmitEditing`. Checked by: review (by hand).
- SHOULD NOT put more than one button in an input. Checked by: review (by hand).

## Related
Use instead:
- Use InputComplex instead when the label has to be inside the box.
- Use InputButtonGroup instead when a button next to the input works with its text.
- Use Textarea instead when people write more than one line.
- Use SearchInput instead when they search.

Not in this system: `TextInput`, `TextField`, `PasswordInput`, `NumberInput`, `InputGroup`, `InputField`, `EmailInput`, `PasswordField` — use `Input` with `secureTextEntry`, `keyboardType` or an addon.

Works with: `Field`.
