---
name: Combobox
import: "import { Combobox } from '@vacuumlabs/mobile-ui'"
group: Forms
figma-node: "430:4114"
aliases: searchable select, autocomplete, multi select, country picker, people picker
spec-version: 1
---

# Combobox

## Purpose
Choosing one or more options from a long list, with search.

## When to use
- More than about 15 options, such as countries, cities or people.
- Several options from a longer list, with `multiple`.

## When NOT to use
- Two to four options → `RadioButton`.
- Five to 15 options → `Select`.
- A value that is not in the list → `Input`.
- Searching the app → `SearchBar`.

## Anatomy
A box with the chosen option. A press opens a full-screen sheet with a search input and the options.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `onValueChange` | `(value: string) => void \| (value: string[]) => void` | required | none | Gets the new value, or the new list with `multiple` |
| `options` | `ComboboxOption[] \| ComboboxGroup[]` | required | none | Options, or groups of them |
| `multiple` | `boolean` | `false` | none | More options can be chosen |
| `value` | `string \| string[]` | none | none | One value, or a list with `multiple` |
| `placeholder` | `string` | none | Text | |
| `title` | `string` | none | none | Heading of the sheet. In a `Field` its label is used |
| `searchPlaceholder` | `string` | `'Search'` | none | Translate it |
| `emptyText` | `string` | `'No results'` | none | Shown when nothing is found. Translate it |
| `disabled` | `boolean` | none | State=Disabled | |
| `error` | `boolean` | none | none | Only the look. Inside a `Field` it is set by `errorText` |
| `closeLabel` | `string` | `'Close'` | none | Read by screen readers. Translate it |
| `accessibilityLabel` | `string` | none | none | |
| `accessibilityHint` | `string` | none | none | |
| `className` | `string` | none | none | Position in the layout only |

One option: `{ value, label, icon?, avatar?, disabled? }`.

Allowed values of Figma Type: Default, With Group Label.
- `Default` — a list of options.
- `With Group Label` — groups of options, each with a label.

Allowed values of Figma State: Default, Hover, Focus, Disabled, Pressed.
- `Default` — no prop.
- `Hover` — does not exist on a phone.
- `Focus` — no prop, the code handles it.
- `Disabled` — the `disabled` prop.
- `Pressed` — no prop, the code handles it.

Do NOT use: `onSearch`, `loading`, `creatable`, `label` — they don't exist.

## Invalid combinations
- `value` as a text with `multiple` — MUST NOT be used together: with `multiple` it is a list.

## Behavior
- A single choice closes the sheet. With `multiple` it stays open until people close it with the cross.
- Search ignores accents and capital letters: "kosice" finds "Košice".
- All options must be in the app. It does not load them while typing.
- It needs `MobileUIProvider`. It may open from a `BottomSheet`.

## Touch
- The box is at least 48 high, and so are the options.

## Accessibility
- MUST have a `Field` with a `label` around it, or its own `accessibilityLabel`. Checked by: review (by hand).
- MUST translate `searchPlaceholder`, `emptyText` and `closeLabel`. Checked by: review (by hand).

## Content
- The placeholder says what to choose: "Choose a city".

## Examples
### Correct
```tsx
<Field label="City">
  <Combobox title="City" placeholder="Choose a city" options={cities} value={city} onValueChange={setCity} />
</Field>
<Field label="Approvers">
  <Combobox multiple title="Approvers" options={people} value={approvers} onValueChange={setApprovers} />
</Field>
```
### Incorrect
```tsx
<Combobox options={['Yes', 'No']} />                          // WHY: options are objects, and two of them are RadioButtons
<Combobox multiple value="BA" onValueChange={setCities} />    // WHY: with multiple the value is a list
```

## Agent rules
- MUST NOT use it for fewer than about six options. Checked by: review (by hand).
- SHOULD put the most common options first, then the rest by the alphabet.

## Related
Use instead:
- Use Select instead when there are 5 to 15 options and one is chosen.
- Use RadioButton instead when there are 2 to 4 options.
- Use CheckboxGroup instead when there are a few options and any number can be chosen.

Not in this system: `Autocomplete`, `MultiSelect`, `Command`, `TagInput` — use `Combobox`, with `multiple` for more choices.

Works with: `Field`.
