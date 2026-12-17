---
name: BottomNavigation
import: "import { BottomNavigation } from '@vacuumlabs/mobile-ui'"
group: Navigation
figma-node: "20880:8984"
aliases: tab bar, bottom tabs, main menu
spec-version: 2
---

# BottomNavigation

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
Switches between the main sections of the app.

## When to use
- Three to five sections people switch between often.

## When NOT to use
- Parts of one screen → `Tabs`.
- An action, such as "New" → `FloatingButton`.
- Steps of a flow → `TopBar` with a way back.

## Anatomy
Three to five items of the same width: an icon and a label under it.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `items` | `BottomNavigationItem[]` | required | none | Three to five main sections. |
| `value` | `string` | required | none | The section people are in |
| `onValueChange` | `(value: string) => void` | required | none | Gets the `value` of the pressed item |
| `showLabel` | `boolean` | `true` | none | Hidden labels are still read by screen readers. |
| `className` | `string` | none | none | Position in the layout only |

One item: `{ value, label, icon, disabled? }`.

Do NOT use: `tabs`, `badge`, `activeTab`, `onChange` — they don't exist.

## Invalid combinations
- `BottomNavigation` with a fixed `Button` at the bottom — MUST NOT be used together: the actions are too close to the sections.

## Behavior
- It adds the space above the home indicator by itself.
- It does not move between screens. The app connects it to the navigator.
- It stays on the main screens and is hidden on details and in forms.
- Long labels are cut. The text grows up to 150 %.

## Touch
- Every item is at least 48 high.

## Accessibility
- MUST give every item a `label`, also with `showLabel={false}`. Checked by: TypeScript.
- Screen readers read the label, "tab" and whether it is selected.

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Double tap (VoiceOver, TalkBack) | Opens the section of that tab. |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and opens that tab. The component adds no keys of its own. |

## Content
- One short word for each: "Home", "Expenses", "Profile".

## Examples
### Correct
```tsx
<BottomNavigation
  value={section}
  onValueChange={setSection}
  items={[
    { value: 'home', label: 'Home', icon: House },
    { value: 'expenses', label: 'Expenses', icon: Receipt },
    { value: 'settings', label: 'Settings', icon: Settings },
  ]}
/>
```
### Incorrect
```tsx
<BottomNavigation items={[{ value: 'new', label: 'New expense', icon: Plus }]} />  // WHY: an action is not a section, use FloatingButton
```

## Agent rules
- MUST have three to five items. Checked by: review (by hand).
- SHOULD keep the labels visible. Icons alone are hard to guess. Checked by: review (by hand).

## Related
Use instead:
- Use Tabs instead when the parts belong to one screen.

Not in this system: `TabBar`, `BottomTabs`, `NavigationMenu`, `Sidebar`, `HamburgerMenu`, `TabNavigator` — use `BottomNavigation`, with the rest of the sections in an `ActionItemGroup` on the last one.

Works with: `TopBar`, `FloatingButton`.
