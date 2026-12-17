---
name: InputComplex
import: "import { InputComplex } from '@vacuumlabs/mobile-ui'"
group: Forms
figma-node: "20987:1172"
aliases: input with inner label, floating label, outlined input, amount input
spec-version: 3
---

# InputComplex

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
A taller input with its label inside, for a few important values.

## When to use
- A short form where each value deserves space, such as an amount or a card number.

## When NOT to use
- Ordinary forms → `Field` with `Input`.
- Long text → `Textarea`.

## Anatomy
The label, which moves up when the input is active or filled, under it `[prefix] value [suffix]`. `leftAddon` and `rightAddon` stand beside both lines.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `label` | `string` | required | Label | Stays inside the box and moves up when the input is active or filled. |
| `disabled` | `boolean` | none | Variant=disabled | |
| `error` | `boolean` | none | Variant=error | Only the look. Inside a `Field` it is set by `errorText` |
| `ref` | `Ref<InputRef>` | none | none | |
| `prefix` | `string` | none | Prefix | Short text before the value, such as "+421". |
| `suffix` | `string` | none | Suffix | Short text after the value, such as "€". |
| `leftAddon` | `ReactNode` | none | Addon 1 | |
| `rightAddon` | `ReactNode` | none | Addon 2 | |
| `className` | `string` | none | none | Position in the layout only |

It also takes the props of `TextInput`, such as `value` and `onChangeText`.

Allowed values of Figma Variant: default, active, filled, disabled, disabled-filled, error.

| Figma value | In code |
|---|---|
| `default` | No prop. |
| `active` | No prop, the code handles it while typing. |
| `filled` | A `value`. |
| `disabled` | The `disabled` prop. |
| `disabled-filled` | The `disabled` prop with a `value`. |
| `error` | `errorText` of the `Field` around it. |

Do NOT use: `description`, `errorText`, `variant`, `size` — they don't exist.

## Invalid combinations
- `label` with a `label` of the `Field` around it — MUST NOT be used together: the name would be there twice. Checked by: manual (review by hand).
- `InputComplex` and `Input` in one form — MUST NOT be used together: the labels would be in two different places. Checked by: manual (review by hand).

## Behavior
- At least 56 high. It grows with large system text.
- `prefix` and `suffix` are not part of the value.

## Touch
- A press anywhere in the box starts typing.

## Accessibility
- MUST have a `label`. It also names the input for screen readers. Checked by: automated (TypeScript, in `npm run check`).
- SHOULD say the unit in the label when it matters, "Amount in EUR". Checked by: manual (review by hand).

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Typing (on-screen keyboard) | Edits the value. The screen picks the keyboard with `keyboardType` or `inputMode` (`email-address`, `numeric`, `phone-pad`) and autofill with `textContentType` and `autoComplete`. |
| Return (on-screen keyboard) | Its label and action come from the screen: `returnKeyType="next"` with `onSubmitEditing` that focuses the next field, `"done"` or `"go"` with one that submits. Without them Return closes the keyboard. |
| Tap on the field or its label area | Focuses the input and opens the keyboard. |
| Inside a `BottomSheet` | The sheet rises above the keyboard and returns when the keyboard closes. |
| Double tap (VoiceOver, TalkBack) | Focuses the input. Buttons in `leftAddon` or `rightAddon` keep their own input. |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and focuses the input. The component adds no keys of its own. |

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.field` | `text-field` | Background inside form controls and the outline Button. |

## Content
- Label: one to three words. Prefix and suffix: a symbol or a unit.

## Examples
### Correct
```tsx
<InputComplex label="Amount" prefix="€" value={amount} onChangeText={setAmount} keyboardType="decimal-pad" />
<Field errorText={ibanError}>
  <InputComplex label="IBAN" value={iban} onChangeText={setIban} autoCapitalize="characters" />
</Field>
```
### Incorrect
```tsx
<Field label="Amount"><InputComplex label="Amount" /></Field>   // WHY: the label is there twice
<InputComplex placeholder="Amount" />                           // WHY: label is required
```

## Agent rules
- MUST put the error in a `Field` without a `label` around it. Checked by: manual (review by hand).
- SHOULD NOT have more than about four on a screen. Checked by: manual (review by hand).

## Related
Use instead:
- Use Input instead when the form has more than a few fields.

Not in this system: `FloatingLabelInput`, `AmountInput`, `CurrencyInput` — use `InputComplex` with `prefix` or `suffix`.

Works with: `Field` for the error and the description.
