---
name: ButtonGroup
import: "import { ButtonGroup, InputButtonGroup } from '@vacuumlabs/mobile-ui'"
group: Actions
figma-node: "18672:224279"
aliases: joined buttons, split button, stepper, input with a button
spec-version: 3
---

# ButtonGroup

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
Joins two to four short, related actions into one strip. `InputButtonGroup` joins an input with a button.

## When to use
- A pair of opposite steps, such as minus and plus.
- An input with one action that uses its text, such as a discount code with "Apply" (`InputButtonGroup`).

## When NOT to use
- The main action of a screen → `Button`.
- Choosing one of a few values → `ToggleGroup`.
- Switching parts of a screen → `Tabs`.
- Unit or symbol next to an input → `Input` with an addon.

## Anatomy
`ButtonGroup`: two or more segments with text, an icon or both. `InputButtonGroup`: `[startButton] input [endButton]`.

## Variants & props
Variants: outline, default, secondary.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `buttons` | `GroupButton[]` | required | Button 1 to Button 6 | From left to right, or from top to bottom |
| `variant` | `'outline' \| 'default' \| 'secondary'` | `'outline'` | Variant | |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Orientation | |
| `className` | `string` | none | none | Position in the layout only |

One button: `{ onPress, buttonText?, icon?, disabled?, accessibilityLabel? }`. With only an `icon` the `accessibilityLabel` is required.

Allowed values of variant: outline, default, secondary.

| Value | Meaning | Figma value |
|---|---|---|
| `outline` | Segments with a border. The usual choice. | `outline` |
| `default` | Filled with the primary color. | `default` |
| `secondary` | Filled with the quiet color. | `secondary` |

Allowed values of orientation: horizontal, vertical.

| Value | Meaning | Figma value |
|---|---|---|
| `horizontal` | Next to each other. | `horizontal` |
| `vertical` | Under each other. | `vertical` |

Do NOT use: `children`, `size`, `"ghost"`, `"destructive"` — they don't exist.

`InputButtonGroup`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `disabled` | `boolean` | none | none | |
| `error` | `boolean` | none | none | Red border. Inside a Field use its `errorText` instead. |
| `ref` | `Ref<InputRef>` | none | none | |
| `leftAddon` | `ReactNode` | none | none | An Icon or a short Text before the value, such as a search icon or "€". |
| `rightAddon` | `ReactNode` | none | none | An Icon, a short Text or a small icon Button after the value. |
| `startButton` | `GroupButton` | none | ButtonGroup Placement=start | |
| `endButton` | `GroupButton` | none | ButtonGroup Placement=end | |
| `className` | `string` | none | none | Position in the layout only |

It also takes the props of `TextInput`, such as `value` and `onChangeText`. `startButton` and `endButton` have the same shape as one button of `ButtonGroup`.

Allowed values of Figma ButtonGroup Placement: both, start, end.

| Figma value | In code |
|---|---|
| `both` | `startButton` and `endButton`. |
| `start` | Only `startButton`. |
| `end` | Only `endButton`. |

## Invalid combinations
- More than four segments — MUST NOT be used together: they do not fit the width of a phone. Checked by: manual (review by hand).

## Behavior
- Every segment is at least 48 high and grows with large system text.
- `disabled` belongs to one segment, not to the whole group.
- This is a web pattern, kept because it is in Figma. On a phone one `Button` is usually clearer.

## Touch
- Segments are 48 high and touch each other, so there is no larger touch area around them.

## Accessibility
- MUST give a segment with only an icon an `accessibilityLabel`, such as "Add one". Checked by: automated (TypeScript, in `npm run check`).
- VoiceOver and TalkBack read every segment as its own button.

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Double tap (VoiceOver, TalkBack) | Presses that button. |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and presses that button. The component adds no keys of its own. |

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.foreground` | `text-foreground` | Default color of text and icons. |
| `color.primary` | `bg-primary` | The one main action and the chosen state: default Button, Floating Button, checked Checkbox, Radio and Switch, active tab, border of a focused field. |
| `color.primary-foreground` | `text-primary-foreground` | Text and icons on a primary fill. |
| `color.secondary` | `bg-secondary` | Fill of controls of lower importance: secondary Button and Badge. |
| `color.secondary-foreground` | `text-secondary-foreground` | Text and icons on a secondary fill. |
| `color.input` | `bg-input`, `border-input` | Outline of form controls and of the outline Button. |
| `color.field` | `bg-field` | Background inside form controls and the outline Button. |
| `color.focus-ring` | `ring-focus-ring` | Ring around the control that has keyboard focus. |
| `font.sans-medium` | `font-sans-medium` | Medium weight: labels, buttons, small text. |
| `text.sm` | `text-sm` | Default interface text: labels, buttons, fields, list rows, help text. |
| `shadow.xs` | `shadow-xs` | Form controls and outline buttons that sit on the screen. |
| `size.control` | `min-h-control` | Smallest visible height of fields, selects and medium text buttons. |

## Content
- One word for each segment, all of the same kind: verbs with verbs.

## Examples
### Correct
```tsx
<ButtonGroup
  buttons={[
    { icon: Minus, accessibilityLabel: 'Remove one', onPress: remove, disabled: count === 0 },
    { icon: Plus, accessibilityLabel: 'Add one', onPress: add },
  ]}
/>
<InputButtonGroup placeholder="Discount code" value={code} onChangeText={setCode} endButton={{ buttonText: 'Apply', onPress: apply }} />
```
### Incorrect
```tsx
<ButtonGroup><Button buttonText="Yes" /></ButtonGroup>       // WHY: there are no children; pass `buttons`
<ButtonGroup buttons={[{ buttonText: 'Day' }, { buttonText: 'Week' }]} />  // WHY: choosing a value is ToggleGroup, which says what is chosen
```

## Agent rules
- MUST NOT use it for choosing a value, because it does not say which one is chosen. Checked by: manual (review by hand).
- SHOULD prefer one `Button`, and propose the group only when the actions are a pair. Checked by: manual (review by hand).

## Related
Use instead:
- Use Button instead when there is one action or one is more important than the others.
- Use ToggleGroup instead when one of the options stays chosen.
- Use Tabs instead when the options switch what is under them.

Not in this system: `SplitButton`, `ButtonBar` — use `Button`, with more choices in a `BottomSheet`.

Works with: `Field`, which gives `InputButtonGroup` its label and error.
