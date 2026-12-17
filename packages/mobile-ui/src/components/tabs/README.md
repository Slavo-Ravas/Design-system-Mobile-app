---
name: Tabs
import: "import { Tabs } from '@vacuumlabs/mobile-ui'"
group: Navigation
figma-node: "21033:11758"
aliases: segmented control, sections of a screen, views
spec-version: 2
---

# Tabs

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
Switching between parts of one screen.

## When to use
- Two to four views of the same thing, such as All and Unread.

## When NOT to use
- The main sections of the app → `BottomNavigation`.
- Filters that can be combined → `Chip`.
- A value in a form → `RadioButton` or `ToggleGroup`.

## Anatomy
A row of tabs, each `[icon] label [badge]`. The content under it belongs to the screen.

## Variants & props
Variants: default, underlined.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `items` | `TabItem[]` | required | Show 3rd to 8th Tabs Trigger | From left to right |
| `value` | `string` | required | none | The tab that is shown |
| `onValueChange` | `(value: string) => void` | required | none | Gets the `value` of the pressed tab |
| `variant` | `'default' \| 'underlined'` | `'default'` | Style | `default` shares the width, for two to four short labels. `underlined` scrolls sideways when the labels do not fit. |
| `className` | `string` | none | none | Position in the layout only |

One item: `{ value, label, icon?, badge?, disabled? }`. `badge` is a number.

Allowed values of variant: default, underlined.
- `default` — joined in a gray box that shares the width. For two to four short labels.
- `underlined` — a line under the current tab. Scrolls sideways when the labels do not fit.

Allowed values of Figma Style: default, underlined.
- `default` — `variant="default"`.
- `underlined` — `variant="underlined"`.

Do NOT use: `children`, `defaultValue`, `content`, `"pills"` — they don't exist.

## Invalid combinations
- `variant="default"` with more than four items — MUST NOT be used together: the labels get cut. Use `underlined`.

## Behavior
- It draws only the row. The screen shows the content for the current `value`.
- It does not keep its state, and there is no swiping between the parts.
- The text grows up to 150 %.

## Touch
- The tabs look 28 or 36 high and have a touch area of 48. Leave at least 10 points above and below.

## Accessibility
- Screen readers read the label with the number, "tab" and whether it is selected.
- SHOULD tell the same in the label when the meaning of an `icon` is not obvious. Checked by: review (by hand).

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Double tap (VoiceOver, TalkBack) | Shows the part of that tab (`onValueChange`). |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and opens that tab. The component adds no keys of its own. |

## Content
- One or two words, all of the same kind.

## Examples
### Correct
```tsx
<Tabs items={[{ value: 'all', label: 'All' }, { value: 'unread', label: 'Unread', badge: 3 }]} value={tab} onValueChange={setTab} />
```
### Incorrect
```tsx
<Tabs items={steps} value={step} onValueChange={setStep} />        // WHY: steps have an order, use screens with a TopBar
<Tabs><TabsList /></Tabs>                                          // WHY: there are no parts inside; pass `items`
```

## Agent rules
- MUST keep the scroll position and typed text of a part when people come back to it. Checked by: review (by hand).
- SHOULD NOT have tabs inside tabs. Checked by: review (by hand).

## Related
Use instead:
- Use ToggleGroup instead when the choice changes how the same content looks.
- Use Chip instead when several filters can be on.

Not in this system: `TabsList`, `TabsTrigger`, `TabsContent`, `SegmentedControl`, `TabView`, `SegmentedTabs` — use `Tabs` with `items` and show the content yourself.
