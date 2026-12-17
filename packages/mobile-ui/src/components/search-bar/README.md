---
name: SearchBar
import: "import { SearchBar, SearchInput, SearchTopBar } from '@vacuumlabs/mobile-ui'"
group: Navigation
figma-node: "20964:9862"
aliases: search, search field, find, filter by text
spec-version: 3
---

# SearchBar

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
Searching. `SearchInput` is only the field, `SearchBar` adds Back or a text action, `SearchTopBar` is the top of a whole search screen.

## When to use
- `SearchTopBar`: a screen that is only for searching.
- `SearchBar`: a row above a list.
- `SearchInput`: inside another layout.

## When NOT to use
- Other text → `Input`.
- Choosing from a long list in a form → `Combobox`, which has its own search.

## Anatomy
`[back arrow] magnifier, text, cross [actionText]`.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `onChangeText` | `(text: string) => void` | required | none | |
| `value` | `string` | required | none | |
| `disabled` | `boolean` | none | none | |
| `ref` | `Ref<InputRef>` | none | none | |
| `loading` | `boolean` | `false` | none | Results are on their way. The spinner replaces the magnifier |
| `onBackPress` | `() => void` | none | Variant=back-button | Shows the back arrow before the input. |
| `actionText` | `string` | none | Action link | Text action after the input, such as "Cancel". |
| `onActionPress` | `() => void` | none | none | |
| `clearLabel` | `string` | `'Clear'` | none | Read by screen readers on the cross. Translate it |
| `backLabel` | `string` | `'Back'` | none | Read by screen readers on the back arrow. Translate it. |
| `className` | `string` | none | none | Position in the layout only |

It also takes the props of `TextInput`, such as `placeholder` and `onSubmitEditing`.

Allowed values of Figma Variant: action-link, back-button.

| Figma value | In code |
|---|---|
| `action-link` | `actionText`, such as "Cancel". |
| `back-button` | `onBackPress`. |

Do NOT use: `onSearch`, `onClear`, `results`, `debounce` — they don't exist.

`SearchInput`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `value` | `string` | required | Value | |
| `onChangeText` | `(text: string) => void` | required | none | |
| `disabled` | `boolean` | none | State=disabled | |
| `ref` | `Ref<InputRef>` | none | none | |
| `loading` | `boolean` | `false` | none | Results are on their way. The spinner replaces the magnifier |
| `clearLabel` | `string` | `'Clear'` | none | Read by screen readers on the cross. Translate it |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of Figma State: default, active, filled, disabled.

| Figma value | In code |
|---|---|
| `default` | An empty `value`. |
| `active` | No prop, the code handles it while typing. |
| `filled` | A `value`. The cross appears. |
| `disabled` | The `disabled` prop. |

`SearchTopBar`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `onChangeText` | `(text: string) => void` | required | none | |
| `value` | `string` | required | none | |
| `disabled` | `boolean` | none | none | |
| `ref` | `Ref<InputRef>` | none | none | |
| `loading` | `boolean` | `false` | none | Results are on their way. The spinner replaces the magnifier |
| `onBackPress` | `() => void` | none | none | Shows the back arrow before the input. |
| `actionText` | `string` | none | none | Text action after the input, such as "Cancel". |
| `onActionPress` | `() => void` | none | none | |
| `scroll` | `boolean` | `false` | Scroll | Set to true once the content under the bar has scrolled. Adds a background and a line. |
| `clearLabel` | `string` | `'Clear'` | none | Read by screen readers on the cross. Translate it |
| `backLabel` | `string` | `'Back'` | none | Read by screen readers on the back arrow. Translate it. |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of Figma Scroll: false, true.

| Figma value | In code |
|---|---|
| `false` | No prop. |
| `true` | The `scroll` prop. |

## Invalid combinations
- `TopBar` with `SearchTopBar` — MUST NOT be used together: both add the space under the status bar. Checked by: manual (review by hand).
- `onBackPress` with `actionText` "Cancel" — MUST NOT be used together: both do the same. Checked by: manual (review by hand).

## Behavior
- The cross empties the text and stays hidden while there is none.
- It only reports the text. The app searches, and waits a moment between letters when it asks a server.
- Correction of words is off. The keyboard has a Search key.

## Touch
- The cross is 16 points large with a touch area of 48.

## Accessibility
- MUST have a `placeholder` or an `accessibilityLabel`. The placeholder is the name for screen readers. Checked by: assisted (screen-reader check `scripts/a11y-check.mjs`, then review by hand).
- MUST translate `clearLabel` and `backLabel`. Checked by: manual (review by hand).

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Typing (on-screen keyboard) | Edits the value. The screen picks the keyboard with `keyboardType` or `inputMode` (`email-address`, `numeric`, `phone-pad`) and autofill with `textContentType` and `autoComplete`. |
| Return (on-screen keyboard) | Labelled Search (`returnKeyType="search"`); calls `onSubmitEditing` of the screen. Results usually update while typing, so it only closes the keyboard. |
| Double tap (VoiceOver, TalkBack) | On Clear: empties the field. On Back (`SearchBar`): calls `onBackPress`. On the action: calls `onActionPress`. |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and presses it. The component adds no keys of its own. |

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.background` | `bg-background` | Canvas of a screen and of the bars, sheets and tables that sit on it. |
| `color.muted-foreground` | `text-muted-foreground` | Supporting text: descriptions, help text, placeholders, dates, inactive tabs. |
| `color.border` | `border-border` | Dividing lines and outlines of things that are not form controls: Divider, Card, Table, Accordion, bars. |
| `color.field` | `text-field` | Background inside form controls and the outline Button. |

## Content
- The placeholder says what can be found: "Search expenses".

## Examples
### Correct
```tsx
<SearchTopBar placeholder="Search expenses" value={query} onChangeText={setQuery} onBackPress={goBack} loading={isFetching} scroll={scrolled} />
<SearchInput placeholder="Search" value={query} onChangeText={setQuery} />
```
### Incorrect
```tsx
<Input placeholder="Search" leftAddon={<Icon as={Search} />} />   // WHY: SearchInput has the icon, the cross and the keyboard key
<SearchInput placeholder="Search" onSearch={find} />              // WHY: use value and onChangeText
```

## Agent rules
- MUST show `Empty` when nothing is found, with the searched text in it. Checked by: manual (review by hand).
- SHOULD search while typing, not only after pressing the key. Checked by: manual (review by hand).

## Related
Use instead:
- Use TopBar instead when the screen has a title.
- Use Combobox instead when people choose a value in a form.

Not in this system: `SearchField`, `SearchHeader`, `SearchBox`, `SearchInputField` — use `SearchInput` or `SearchTopBar`.

Works with: `Chip` for filters under it, `Empty`.
