---
name: TopBar
import: "import { TopBar } from '@vacuumlabs/mobile-ui'"
group: Navigation
figma-node: "20939:43855"
aliases: header, nav bar, app bar, screen title, back button
spec-version: 2
---

# TopBar

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
The title of the screen, the way back and one or two actions.

## When to use
- At the top of every screen, except full-screen pictures and the first steps of an app.

## When NOT to use
- Moving between the main sections → `BottomNavigation`.
- The top of a search screen → `SearchTopBar`.
- The title inside a sheet → `title` of `BottomSheet`.

## Anatomy
`[back arrow or left] title and supportedText [actionText or actionButtons]`, under the status bar.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `title` | `string` | none | Title | |
| `supportedText` | `string` | none | Supported Text | A second, quieter line under the title. |
| `onBackPress` | `() => void` | none | Left Icon | Shows the back arrow. Use `goBack()` in the sample app |
| `left` | `ReactNode` | none | Variant=custom | Replaces the back arrow, for example with an avatar. |
| `actionText` | `string` | none | Right Actions + Action link | One text action on the right. |
| `onActionPress` | `() => void` | none | none | |
| `actionButtons` | `[Action] \| [Action, Action]` | none | Right Actions + Action buttons | One or two icon actions on the right. |
| `scroll` | `boolean` | `false` | none | Set to true once the content under the bar has scrolled. Adds a background and a line. |
| `backLabel` | `string` | `'Back'` | none | Read by screen readers on the back arrow. Translate it. |
| `className` | `string` | none | none | Position in the layout only |

One action button: `{ icon, accessibilityLabel, onPress, disabled? }`.

Allowed values of Figma Variant: default, custom.
- `default` — `onBackPress`, or nothing on the left.
- `custom` — `left`, for example an `Avatar`.

Do NOT use: `children`, `rightIcon`, `onBack`, `subtitle`, `transparent` — they don't exist.

## Invalid combinations
- `left` with `onBackPress` — MUST NOT be used together: `left` replaces the back arrow.
- `actionText` with `actionButtons` — MUST NOT be used together: there is no space left for the title.

## Behavior
- It adds the space under the status bar by itself. Do not put it in a `SafeAreaView`.
- It knows nothing about navigation. The app says what Back does and turns off the native header.
- Set `scroll` to true once the content has moved. It adds a background and a line.
- The title stays in the middle. A long one is shortened. Its text grows up to 150 %.

## Touch
- The buttons look 36 high and have a touch area of 48.

## Accessibility
- MUST translate `backLabel`. Checked by: review (by hand).
- MUST give every action button an `accessibilityLabel`. Checked by: TypeScript.
- The title is read as a heading.

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Double tap (VoiceOver, TalkBack) | On Back: calls `onBackPress`. On the action or an icon: calls its `onPress`. |
| Android Back, iOS swipe from the left edge | Handled by the router, not the bar. Pass `goBack()` as `onBackPress`, so the button and the gesture lead to the same place. |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and presses it. The component adds no keys of its own. |

## Content
- Title: one to three words, the same as the row or button that led here.
- `actionText`: one word, such as "Save" or "Edit".

## Examples
### Correct
```tsx
<TopBar title="Detail" onBackPress={goBack} backLabel="Back" scroll={scrolled} />
<TopBar title="Expenses" actionButtons={[{ icon: Search, accessibilityLabel: 'Search', onPress: openSearch }]} />
```
### Incorrect
```tsx
<SafeAreaView><TopBar title="Detail" /></SafeAreaView>         // WHY: the space under the status bar is there twice
<TopBar title="Edit" actionText="Save" actionButtons={more} /> // WHY: three actions leave no space for the title
```

## Agent rules
- MUST have `onBackPress` on every screen that was opened from another one. Checked by: review (by hand).
- MUST turn off the native header of the navigator. Checked by: review (by hand).
- SHOULD use `Screen` in the sample app, which adds the bar and `scroll` by itself. Checked by: review (by hand).

## Related
Use instead:
- Use SearchTopBar instead when the screen is for searching.

Not in this system: `Header`, `NavBar`, `AppBar`, `NavigationBar`, `TopAppBar`, `ScreenHeader`, `TopNavigation` — use `TopBar`.

Works with: `BottomNavigation`, `Avatar` in `left`.
