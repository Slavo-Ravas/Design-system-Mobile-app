---
name: MobileUIProvider
import: "import { MobileUIProvider } from '@vacuumlabs/mobile-ui'"
group: Setup
figma-node: none
aliases: provider, setup, root, portal
spec-version: 1
---

# MobileUIProvider

## Purpose
Prepares the app for everything that opens above a screen.

## When to use
- Once, around the whole app, above navigation.

## When NOT to use
- Around one screen or one component → it is already around the app.

## Anatomy
Nothing visible. It sets up gestures, the place for sheets and the place for `toast()`.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `children` | `ReactNode` | required | none | The whole app |

Do NOT use: `theme`, `locale`, `config` — they don't exist.

## Invalid combinations
- Two providers in one app — MUST NOT be used together: a message would be shown twice.

## Behavior
- `BottomSheet`, `Select`, `Combobox`, `DatePicker`, `TimePicker` and `toast()` do not work without it.
- While a sheet is open it hides the rest of the app from screen readers.
- It does not load fonts. The app does that with `useFonts(fonts)`, where `fonts` comes from the library.
- Light and dark follow the phone. It is set through Uniwind, not here.

## Touch
- None.

## Accessibility
- MUST be above navigation, so screen readers stay inside an open sheet. Checked by: review (by hand).

## Content
- None.

## Examples
### Correct
```tsx
<MobileUIProvider>
  <Stack screenOptions={{ headerShown: false }} />
</MobileUIProvider>
```
### Incorrect
```tsx
<Screen><MobileUIProvider><Select options={roles} /></MobileUIProvider></Screen>   // WHY: the sheet would open inside the screen
```

## Agent rules
- MUST be in the app exactly once, in the root layout. Checked by: review (by hand).

## Related
Not in this system: `ThemeProvider`, `ToastProvider`, `PortalHost` — `MobileUIProvider` does what is needed.
