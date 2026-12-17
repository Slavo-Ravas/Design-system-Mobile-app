---
name: Combobox
import: "import { Combobox } from '@vacuumlabs/mobile-ui'"
group: Forms
figma-node: "430:4114"
aliases: searchable select, autocomplete, multi select, country picker, people picker
spec-version: 3
---

# Combobox

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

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
| `disabled` | `boolean` | none | State=disabled | |
| `error` | `boolean` | none | none | Only the look. Inside a `Field` it is set by `errorText` |
| `closeLabel` | `string` | `'Close'` | none | Read by screen readers. Translate it |
| `accessibilityLabel` | `string` | none | none | |
| `accessibilityHint` | `string` | none | none | |
| `className` | `string` | none | none | Position in the layout only |

One option: `{ value, label, icon?, avatar?, disabled? }`.

Allowed values of Figma Type: default, with-group-label.

| Figma value | In code |
|---|---|
| `default` | A list of options. |
| `with-group-label` | Groups of options, each with a label. |

Allowed values of Figma State: default, hover, focus, disabled, pressed.

| Figma value | In code |
|---|---|
| `default` | No prop. |
| `hover` | Does not exist on a phone. |
| `focus` | No prop, the code handles it. |
| `disabled` | The `disabled` prop. |
| `pressed` | No prop, the code handles it. |

Do NOT use: `onSearch`, `loading`, `creatable`, `label` — they don't exist.

## Invalid combinations
- `value` as a text with `multiple` — MUST NOT be used together: with `multiple` it is a list. Checked by: manual (review by hand).

## Behavior
- A single choice closes the sheet. With `multiple` it stays open until people close it with the cross.
- Search ignores accents and capital letters: "kosice" finds "Košice".
- All options must be in the app. It does not load them while typing.
- It needs `MobileUIProvider`. It may open from a `BottomSheet`.

## Touch
- The box is at least 48 high, and so are the options.

## Accessibility
- MUST have a `Field` with a `label` around it, or its own `accessibilityLabel`. Checked by: assisted (screen-reader check `scripts/a11y-check.mjs`, then review by hand).
- MUST translate `searchPlaceholder`, `emptyText` and `closeLabel`. Checked by: manual (review by hand).

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Double tap (VoiceOver, TalkBack) | Closes the keyboard and opens the sheet with a search field and the options. |
| Typing in the search field | Filters the options. |
| Double tap an option | Chooses it. Without `multiple` it also closes the keyboard and the sheet; with `multiple` it adds or removes it and the sheet stays open. |
| Android Back, VoiceOver escape (two-finger Z), drag down, tap outside | Closes the sheet and clears the search. |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and opens the sheet. The component adds no keys of its own. |

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.muted-foreground` | `text-muted-foreground` | Supporting text: descriptions, help text, placeholders, dates, inactive tabs. |
| `color.field` | `text-field` | Background inside form controls and the outline Button. |
| `font.sans-medium` | `font-sans-medium` | Medium weight: labels, buttons, small text. |
| `text.sm` | `text-sm` | Default interface text: labels, buttons, fields, list rows, help text. |
| `size.control` | `min-h-control` | Smallest visible height of fields, selects and medium text buttons. |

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
- MUST NOT use it for fewer than about six options. Checked by: manual (review by hand).
- SHOULD put the most common options first, then the rest by the alphabet. Checked by: manual (review by hand).

## Related
Use instead:
- Use Select instead when there are 5 to 15 options and one is chosen.
- Use RadioButton instead when there are 2 to 4 options.
- Use CheckboxGroup instead when there are a few options and any number can be chosen.

Not in this system: `Autocomplete`, `MultiSelect`, `Command`, `TagInput`, `SearchableSelect`, `AutocompleteInput` — use `Combobox`, with `multiple` for more choices.

Works with: `Field`.
