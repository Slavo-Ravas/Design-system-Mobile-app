---
name: Chip
import: "import { Chip } from '@vacuumlabs/mobile-ui'"
group: Actions
figma-node: "21034:1080"
aliases: filter, filter chip, tag filter, pill
spec-version: 3
---

# Chip

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
A small filter above a list that people turn on and off.

## When to use
- Filters above a list, such as "Unpaid" or "This month".
- Suggestions people can add with one tap.

## When NOT to use
- A status that cannot be pressed → `Badge`.
- Parts of one screen → `Tabs`.
- An answer in a form → `RadioButton` or `Checkbox`.
- An action → `Button`.

## Anatomy
`[icon] label`, in a rounded shape.

## Variants & props
Variants: primary, secondary.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `selected` | `boolean` | required | Selected | |
| `onSelectedChange` | `(selected: boolean) => void` | required | none | Gets the new state |
| `label` | `string` | none | Label | Leave out for an icon alone |
| `icon` | `LucideIcon` | none | Icon | |
| `variant` | `'primary' \| 'secondary'` | `'primary'` | Variant | `primary` fills with the main color when selected, `secondary` with gray. |
| `disabled` | `boolean` | `false` | none | |
| `accessibilityLabel` | `string` | none | none | Required without `label` |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of variant: primary, secondary.

| Value | Meaning | Figma value |
|---|---|---|
| `primary` | Gray, filled with the primary color when selected. The usual choice. | `primary` |
| `secondary` | Plain, gray when selected. For a second, quieter row of filters. | `secondary` |

Allowed values of Figma Selected: false, true.

| Figma value | In code |
|---|---|
| `false` | No prop. |
| `true` | The `selected` prop. |

Do NOT use: `active`, `checked`, `onRemove`, `size`, `"outline"`, `"default"` — they don't exist.

## Invalid combinations
- `primary` and `secondary` chips in one row — MUST NOT be used together: the difference would look like a state. Checked by: manual (review by hand).

## Behavior
- It does not keep its state. The screen passes `selected` and changes it in `onSelectedChange`.
- Several chips go in a row that wraps, or in a `ScrollArea` that scrolls sideways.

## Touch
- It is 32 high and its touch area reaches 8 points past each edge. Keep at least 8 points between chips.

## Accessibility
- MUST give a chip with only an icon an `accessibilityLabel`. Checked by: automated (TypeScript, in `npm run check`).
- VoiceOver and TalkBack read the label and whether it is on.

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Double tap (VoiceOver, TalkBack) | Calls `onPress`, usually turns the filter on or off. |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and presses it. The component adds no keys of its own. |

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.background` | `bg-background` | Canvas of a screen and of the bars, sheets and tables that sit on it. |
| `color.foreground` | `text-foreground` | Default color of text and icons. |
| `color.primary` | `bg-primary` | The one main action and the chosen state: default Button, Floating Button, checked Checkbox, Radio and Switch, active tab, border of a focused field. |
| `color.primary-foreground` | `text-primary-foreground` | Text and icons on a primary fill. |
| `color.accent` | `bg-accent` | Pressed or picked state of rows, chips, toggles and days, and the Skeleton. |
| `color.focus-ring` | `ring-focus-ring` | Ring around the control that has keyboard focus. |
| `font.sans-medium` | `font-sans-medium` | Medium weight: labels, buttons, small text. |
| `text.sm` | `text-sm` | Default interface text: labels, buttons, fields, list rows, help text. |

## Content
- One or two words that say what stays in the list: "Unpaid", not "Show unpaid only".

## Examples
### Correct
```tsx
<View className="flex-row flex-wrap gap-2">
  <Chip label="Unpaid" selected={unpaid} onSelectedChange={setUnpaid} />
  <Chip label="Travel" icon={Plane} selected={travel} onSelectedChange={setTravel} />
</View>
```
### Incorrect
```tsx
<Chip label="Paid" variant="secondary" />                  // WHY: a status nobody can change is a Badge
<Chip label="Save" onSelectedChange={save} />              // WHY: an action is a Button
```

## Agent rules
- MUST pass `selected` and `onSelectedChange` together, or the chip never looks turned on. Checked by: manual (review by hand).
- SHOULD show the number of results or an `Empty` after filtering, so people see what the filter did. Checked by: manual (review by hand).

## Related
Use instead:
- Use Badge instead when it only shows a status.
- Use Tabs instead when exactly one part of the screen is visible at a time.
- Use ToggleGroup instead when one of two to four values is always chosen.

Not in this system: `FilterChip`, `ChipGroup`, `FilterPill`, `ChoiceChip` — use `Chip` in a row.

Works with: `Empty` for a filter without results.
