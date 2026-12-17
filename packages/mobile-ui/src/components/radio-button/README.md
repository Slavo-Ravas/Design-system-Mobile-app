---
name: RadioButton
import: "import { RadioButton, RadioGroup } from '@vacuumlabs/mobile-ui'"
group: Forms
figma-node: "65:326"
aliases: radio, single choice, option
spec-version: 2
---

# RadioButton

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
One answer out of two to four, all visible at once. It always lives in a `RadioGroup`.

## When to use
- Two to four options people should compare, such as ways of delivery.

## When NOT to use
- Five to 15 options → `Select`.
- Any number of options → `Checkbox`.
- On or off → `Switch`.
- Changing the view above a list → `ToggleGroup`.

## Anatomy
A circle, a label and a description, all one touch target. `box` puts them in a frame.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `value` | `string` | required | none | The value the group reports |
| `label` | `string` | none | Show Label + Label | Leave out only when the text is elsewhere |
| `description` | `string` | none | Show Description + Description | |
| `box` | `boolean` | none | Box | Puts the whole row in a bordered box that is highlighted when on. |
| `controlPosition` | `'left' \| 'right'` | none | Control | Side of the control. |
| `disabled` | `boolean` | none | none | |
| `accessibilityLabel` | `string` | none | none | Required without `label` |
| `className` | `string` | none | none | Position in the layout only |

It also takes `testID`, `onFocus`, `onBlur` and `accessibilityHint`.

Allowed values of controlPosition: left, right.
- `left` — before the label. The usual place.
- `right` — after the label, when the texts should line up.

Allowed values of Figma Active: false, true.
- `false` — its `value` is not the `value` of the group.
- `true` — its `value` is the `value` of the group.

Allowed values of Figma Box: false, true.
- `false` — no prop.
- `true` — the `box` prop.

Allowed values of Figma Control: left, right.
- `left` — `controlPosition="left"`.
- `right` — `controlPosition="right"`.

Do NOT use: `checked`, `onPress`, `name`, `selected` — they don't exist.

`RadioGroup`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `onValueChange` | `(value: string) => void` | required | none | |
| `accessibilityLabel` | `string` | required | none | The question the options answer |
| `children` | `ReactNode` | required | none | RadioButtons |
| `value` | `string` | none | none | Value of the chosen option |
| `disabled` | `boolean` | `false` | none | Turns off all options |
| `className` | `string` | none | none | Position in the layout only |

## Invalid combinations
- `RadioButton` without a `RadioGroup` around it — MUST NOT be used together: it throws an error.
- `description` without `label` — MUST NOT be used together: the description would not be shown.

## Behavior
- The group knows which option is chosen. A single option has no state of its own.
- A chosen option cannot be turned off by pressing it again.

## Touch
- The whole row can be pressed, not only the circle. `RadioGroup` sets the space between rows.

## Accessibility
- MUST name the group with `accessibilityLabel`. Checked by: TypeScript.
- MUST have a `label` or an `accessibilityLabel` on every option. Checked by: TypeScript.
- Screen readers read the label, "radio button" and whether it is chosen.

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Double tap (VoiceOver, TalkBack) | Chooses that option (`onValueChange`). |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and chooses that option. The component adds no keys of its own. |

## Content
- Options of the same kind and about the same length. Put the explanation in `description`.

## Examples
### Correct
```tsx
<RadioGroup accessibilityLabel="Delivery" value={delivery} onValueChange={setDelivery}>
  <RadioButton box value="courier" label="Courier" description="Tomorrow, 4 EUR" />
  <RadioButton box value="pickup" label="Pick up in a shop" description="Today, free" />
</RadioGroup>
```
### Incorrect
```tsx
<RadioButton label="Courier" value="courier" />              // WHY: without RadioGroup it throws an error
<RadioGroup value={country} onValueChange={setCountry} />    // WHY: no name and no options; a long list is a Combobox
```

## Agent rules
- MUST be inside a `RadioGroup`. Checked by: review (by hand).
- SHOULD have the most common option chosen in advance, unless the choice costs money or gives consent. Checked by: review (by hand).

## Related
Use instead:
- Use Select instead when there are 5 to 15 options.
- Use Checkbox instead when more options can be chosen.
- Use ToggleGroup instead when the choice changes a view and is not part of a form.

Not in this system: `Radio`, `RadioGroupItem`, `RadioCard` — use `RadioButton`, with `box` for a card.
