---
name: InputComplex
import: "import { InputComplex } from '@vacuumlabs/mobile-ui'"
group: Forms
figma-node: "20987:1172"
aliases: input with inner label, floating label, outlined input, amount input
spec-version: 1
---

# InputComplex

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
| `disabled` | `boolean` | none | Variant=Disabled | |
| `error` | `boolean` | none | Variant=Error | Only the look. Inside a `Field` it is set by `errorText` |
| `ref` | `Ref<InputRef>` | none | none | |
| `prefix` | `string` | none | Prefix | Short text before the value, such as "+421". |
| `suffix` | `string` | none | Suffix | Short text after the value, such as "€". |
| `leftAddon` | `ReactNode` | none | Addon 1 | |
| `rightAddon` | `ReactNode` | none | Addon 2 | |
| `className` | `string` | none | none | Position in the layout only |

It also takes the props of `TextInput`, such as `value` and `onChangeText`.

Allowed values of Figma Variant: Default, Active, Filled, Disabled, Disabled (Filled), Error.
- `Default` — no prop.
- `Active` — no prop, the code handles it while typing.
- `Filled` — a `value`.
- `Disabled` — the `disabled` prop.
- `Disabled (Filled)` — the `disabled` prop with a `value`.
- `Error` — `errorText` of the `Field` around it.

Do NOT use: `description`, `errorText`, `variant`, `size` — they don't exist.

## Invalid combinations
- `label` with a `label` of the `Field` around it — MUST NOT be used together: the name would be there twice.
- `InputComplex` and `Input` in one form — MUST NOT be used together: the labels would be in two different places.

## Behavior
- At least 56 high. It grows with large system text.
- `prefix` and `suffix` are not part of the value.

## Touch
- A press anywhere in the box starts typing.

## Accessibility
- MUST have a `label`. It also names the input for screen readers. Checked by: TypeScript.
- SHOULD say the unit in the label when it matters, "Amount in EUR".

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
- MUST put the error in a `Field` without a `label` around it. Checked by: review (by hand).
- SHOULD NOT have more than about four on a screen.

## Related
Use instead:
- Use Input instead when the form has more than a few fields.

Not in this system: `FloatingLabelInput`, `AmountInput`, `CurrencyInput` — use `InputComplex` with `prefix` or `suffix`.

Works with: `Field` for the error and the description.
