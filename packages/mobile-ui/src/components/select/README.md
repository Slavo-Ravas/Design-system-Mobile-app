---
name: Select
import: "import { Select } from '@vacuumlabs/mobile-ui'"
group: Forms
figma-node: "345:11530"
aliases: dropdown, picker, option list, drop-down menu
spec-version: 3
---

# Select

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
A form field for choosing exactly one of about 5 to 15 known options.

## When to use
- One value of a form: category, country from a short list, currency.
- The options do not need explaining or comparing.

## When NOT to use
- Two to four options → `RadioButton`, which shows them all at once.
- More than about 15 options, or more than one choice → `Combobox`.
- On and off → `Switch`.
- A date or a time → `DatePicker` or `TimePicker`.
- A menu of actions → a `BottomSheet` with `ActionItem` rows.

## Anatomy
The field: `[icon] chosen option or placeholder, arrow`. The sheet: title and close button, then options, or groups of options with headings.

## Variants & props
Variants: none. The look follows from `value`, `error` and `disabled`.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `options` | `SelectOption[] \| SelectGroup[]` | required | none | `{ value, label, disabled? }`, or groups `{ label, options }` |
| `value` | `string` | none | State=filled | The `value` of the chosen option |
| `onValueChange` | `(value: string) => void` | required | none | |
| `placeholder` | `string` | none | Placeholder | Shown until something is chosen |
| `icon` | `LucideIcon` | none | Show Icon + Icon | Pass the component, not an element |
| `title` | `string` | label of the Field | none | Title of the sheet. Required outside a Field |
| `disabled` | `boolean` | `false` | State=disabled | Taken from the Field |
| `error` | `boolean` | `false` | none | Red border. Inside a Field use its `errorText` |
| `accessibilityLabel` | `string` | label of the Field, or `title` | none | |
| `accessibilityHint` | `string` | help of the Field | none | |
| `closeLabel` | `string` | `'Close'` | none | Read by screen readers. Translate it |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of Figma State: default, active, filled, filled-active, disabled.

| Figma value | In code |
|---|---|
| `default` | Nothing is chosen, the placeholder shows. |
| `active` | The sheet is open, the code handles it. |
| `filled` | `value` is set. |
| `filled-active` | `value` is set and the sheet is open. |
| `disabled` | The `disabled` prop. |

Do NOT use: `children`, `defaultValue`, `onChange`, `label`, `open`, `multiple`, `searchable` — they don't exist.

## Invalid combinations
- `error` inside a `Field` — MUST NOT be used together: the field turns red without saying why. Give the Field `errorText`. Checked by: manual (review by hand).
- Groups and single options in one `options` — MUST NOT be used together: it is either a list of options or a list of groups. Checked by: manual (review by hand).

## Behavior
- A press hides the keyboard and opens a `BottomSheet`. A small menu under the field is a web pattern.
- Choosing an option calls `onValueChange` and closes the sheet. Closing it another way changes nothing.
- The choice cannot be cleared. If "none" is valid, add it as an option.
- It needs `MobileUIProvider` around the app.

## Touch
- The field and every option are at least 48 high.

## Accessibility
- MUST have a name: a `Field` with a `label`, or `title`. Checked by: assisted (screen-reader check `scripts/a11y-check.mjs`, then review by hand).
- MUST translate `closeLabel` in an app that is not in English. Checked by: manual (review by hand).
- VoiceOver and TalkBack read the name, the chosen option and whether the sheet is open. Options are read as radio buttons.

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Double tap (VoiceOver, TalkBack) | Closes the keyboard and opens the sheet with the options. |
| Double tap an option | Chooses it and closes the sheet. |
| Android Back, VoiceOver escape (two-finger Z), drag down, tap outside | Closes the sheet without a change. |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and opens the sheet. The component adds no keys of its own. |

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.muted-foreground` | `text-muted-foreground` | Supporting text: descriptions, help text, placeholders, dates, inactive tabs. |
| `color.field` | `text-field` | Background inside form controls and the outline Button. |
| `text.sm` | `text-sm` | Default interface text: labels, buttons, fields, list rows, help text. |
| `size.control` | `min-h-control` | Smallest visible height of fields, selects and medium text buttons. |

## Content
- Placeholder: "Choose" or "Choose a category". It never replaces the label.
- Options are short and start with a capital letter. Order them by use, or by alphabet.

## Examples
### Correct
```tsx
<Field label="Category" errorText={error}>
  <Select options={categories} value={category} onValueChange={setCategory} placeholder="Choose" />
</Field>
<Select title="Country" options={[{ label: 'Europe', options: europe }]} value={country} onValueChange={setCountry} />
```
### Incorrect
```tsx
<Select options={yesNo} value={answer} onValueChange={setAnswer} />          // WHY: two options belong in a RadioGroup, and it has no name
<Select><SelectItem value="sk">Slovakia</SelectItem></Select>                // WHY: that is the web API; here options are data
<Select options={['Slovakia']} value={country} onChange={setCountry} />      // WHY: options are { value, label }, the callback is onValueChange
```

## Agent rules
- MUST put a Select of a form inside a `Field`. Checked by: manual (review by hand).
- MUST pass options as data, never as children. Checked by: automated (TypeScript, in `npm run check`).
- SHOULD NOT use it for fewer than five options. Checked by: manual (review by hand).
- MUST NOT build an own menu from `BottomSheet` and rows for choosing a value. Checked by: manual (review by hand).

## Related
Use instead:
- Use RadioButton instead when there are two to four options.
- Use Combobox instead when people need to search, or choose more than one.

Not in this system: `SelectItem`, `SelectTrigger`, `SelectContent`, `Dropdown`, `DropdownMenu`, `Picker`, `SelectField`, `DropdownSelect`, `SelectBox` — use `Select` with `options`.

Works with: `Field`, `BottomSheet`.
