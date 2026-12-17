---
name: BottomNavigation
import: "import { BottomNavigation } from '@vacuumlabs/mobile-ui'"
group: Navigation
figma-node: "20880:8984"
aliases: tab bar, bottom tabs, main menu
spec-version: 3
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
- `BottomNavigation` with a fixed `Button` at the bottom — MUST NOT be used together: the actions are too close to the sections. Checked by: manual (review by hand).

## Behavior
- It adds the space above the home indicator by itself.
- It does not move between screens. The app connects it to the navigator.
- It stays on the main screens and is hidden on details and in forms.
- Long labels are cut. The text grows up to 150 %.

## Touch
- Every item is at least 48 high.

## Accessibility
- MUST give every item a `label`, also with `showLabel={false}`. Checked by: automated (TypeScript, in `npm run check`).
- Screen readers read the label, "tab" and whether it is selected.

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Double tap (VoiceOver, TalkBack) | Opens the section of that tab. |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and opens that tab. The component adds no keys of its own. |

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.background` | `bg-background` | Canvas of a screen and of the bars, sheets and tables that sit on it. |
| `color.primary` | `text-primary` | The one main action and the chosen state: default Button, Floating Button, checked Checkbox, Radio and Switch, active tab, border of a focused field. |
| `color.muted` | `bg-muted` | Quiet areas that are not the action: track of Tabs and Slider, background of images, avatars and icons, table footer, active tab in Bottom Navigation. |
| `color.muted-foreground` | `text-muted-foreground` | Supporting text: descriptions, help text, placeholders, dates, inactive tabs. |
| `color.border` | `border-border` | Dividing lines and outlines of things that are not form controls: Divider, Card, Table, Accordion, bars. |
| `color.focus-ring` | `ring-focus-ring` | Ring around the control that has keyboard focus. |
| `font.sans-semibold` | `font-sans-semibold` | SemiBold weight: headings h2 to h4, card titles, badges. |
| `text.xs` | `text-xs` | Badges, tab labels under icons, raised field labels, captions in charts. |
| `radius.sm` | `rounded-sm` | Small parts inside something larger: icon tile of an Item, option rows, Inline Code. |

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
- MUST have three to five items. Checked by: manual (review by hand).
- SHOULD keep the labels visible. Icons alone are hard to guess. Checked by: manual (review by hand).

## Related
Use instead:
- Use Tabs instead when the parts belong to one screen.

Not in this system: `TabBar`, `BottomTabs`, `NavigationMenu`, `Sidebar`, `HamburgerMenu`, `TabNavigator` — use `BottomNavigation`, with the rest of the sections in an `ActionItemGroup` on the last one.

Works with: `TopBar`, `FloatingButton`.
