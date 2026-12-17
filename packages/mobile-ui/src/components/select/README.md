---
name: Select
import: "import { Select } from '@vacuumlabs/mobile-ui'"
group: Forms
figma-node: "345:11530"
aliases: dropdown, picker, option list, drop-down menu
spec-version: 1
---

# Select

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
| `value` | `string` | none | State=Filled | The `value` of the chosen option |
| `onValueChange` | `(value: string) => void` | required | none | |
| `placeholder` | `string` | none | Placeholder | Shown until something is chosen |
| `icon` | `LucideIcon` | none | Show Icon + Icon | Pass the component, not an element |
| `title` | `string` | label of the Field | none | Title of the sheet. Required outside a Field |
| `disabled` | `boolean` | `false` | State=Disabled | Taken from the Field |
| `error` | `boolean` | `false` | none | Red border. Inside a Field use its `errorText` |
| `accessibilityLabel` | `string` | label of the Field, or `title` | none | |
| `accessibilityHint` | `string` | help of the Field | none | |
| `closeLabel` | `string` | `'Close'` | none | Read by screen readers. Translate it |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of Figma State: Default, Active, Filled, Filled (Active), Disabled.
- `Default` — nothing is chosen, the placeholder shows.
- `Active` — the sheet is open, the code handles it.
- `Filled` — `value` is set.
- `Filled (Active)` — `value` is set and the sheet is open.
- `Disabled` — the `disabled` prop.

Do NOT use: `children`, `defaultValue`, `onChange`, `label`, `open`, `multiple`, `searchable` — they don't exist.

## Invalid combinations
- `error` inside a `Field` — MUST NOT be used together: the field turns red without saying why. Give the Field `errorText`.
- Groups and single options in one `options` — MUST NOT be used together: it is either a list of options or a list of groups.

## Behavior
- A press hides the keyboard and opens a `BottomSheet`. A small menu under the field is a web pattern.
- Choosing an option calls `onValueChange` and closes the sheet. Closing it another way changes nothing.
- The choice cannot be cleared. If "none" is valid, add it as an option.
- It needs `MobileUIProvider` around the app.

## Touch
- The field and every option are at least 48 high.

## Accessibility
- MUST have a name: a `Field` with a `label`, or `title`. Checked by: review (by hand).
- MUST translate `closeLabel` in an app that is not in English. Checked by: review (by hand).
- VoiceOver and TalkBack read the name, the chosen option and whether the sheet is open. Options are read as radio buttons.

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
- MUST put a Select of a form inside a `Field`. Checked by: review (by hand).
- MUST pass options as data, never as children. Checked by: TypeScript.
- SHOULD NOT use it for fewer than five options.
- MUST NOT build an own menu from `BottomSheet` and rows for choosing a value. Checked by: review (by hand).

## Related
Use instead:
- Use RadioButton instead when there are two to four options.
- Use Combobox instead when people need to search, or choose more than one.

Not in this system: `SelectItem`, `SelectTrigger`, `SelectContent`, `Dropdown`, `DropdownMenu`, `Picker` — use `Select` with `options`.

Works with: `Field`, `BottomSheet`.
