---
name: Toggle
import: "import { Toggle, ToggleGroup } from '@vacuumlabs/mobile-ui'"
group: Actions
figma-node: "124:27"
aliases: toggle button, formatting button, on off button, option buttons
spec-version: 2
---

# Toggle

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
A button that stays pressed. `ToggleGroup` joins several and keeps one or more of them on.

## When to use
- Turning on a way of showing things, such as bold text or a grid.
- `ToggleGroup`: one of two to four short values that change the view at once, such as Day, Week, Month.

## When NOT to use
- A setting of the app → `Switch`.
- An answer in a form → `RadioButton` or `Checkbox`.
- Filters above a list → `Chip`.
- Parts of one screen → `Tabs`.

## Anatomy
`[icon] toggleText`. `ToggleGroup` is a row of them without gaps.

## Variants & props
Variants: default, outline.
Sizes: sm, default, lg.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `pressed` | `boolean` | required | none | Whether it is on. Figma calls this State=pressed. |
| `onPressedChange` | `(pressed: boolean) => void` | required | none | Gets the new state |
| `toggleText` | `string` | none | Show Text + Toggle Text | Leave out for an icon alone |
| `icon` | `LucideIcon` | none | Show Icon + Icon | |
| `variant` | `'default' \| 'outline'` | `'default'` | Variant | |
| `size` | `'sm' \| 'default' \| 'lg'` | `'default'` | Size | |
| `disabled` | `boolean` | `false` | State=disabled | |
| `accessibilityLabel` | `string` | none | none | Required without `toggleText` |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of variant: default, outline.
- `default` — no border until it is on.
- `outline` — always with a border.

Allowed values of size: sm, default, lg.
- `sm` — 32 high, for toolbars.
- `default` — 36 high, the usual size.
- `lg` — 40 high, for a toggle that stands alone.

Allowed values of Figma State: default, pressed, disabled.
- `default` — no prop.
- `pressed` — the `pressed` prop.
- `disabled` — the `disabled` prop.

Do NOT use: `value`, `checked`, `selected`, `children`, `"medium"` — they don't exist.

`ToggleGroup`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `onValueChange` | `(value: string) => void \| (value: string[]) => void` | required | none | Gets the new value, or the new list with `multiple` |
| `options` | `Option[]` | required | Toggle 1 to Toggle Last | Two to four |
| `accessibilityLabel` | `string` | required | none | Says what is being chosen, such as "Period" |
| `multiple` | `boolean` | `false` | none | Any number of options can be on |
| `value` | `string \| string[]` | none | none | One value, or a list of values with `multiple` |
| `width` | `'hug' \| 'fill'` | `'hug'` | Width | `fill` shares the whole width, `hug` is as wide as its content. |
| `className` | `string` | none | none | Position in the layout only |

One option: `{ value, toggleText?, icon?, disabled?, accessibilityLabel? }`. Without `toggleText` the `accessibilityLabel` is required.

Allowed values of width: hug, fill.
- `hug` — as wide as its options.
- `fill` — the full width, shared equally.

## Invalid combinations
- `value` as a text with `multiple` — MUST NOT be used together: with `multiple` it is a list.

## Behavior
- It does not keep its state. The screen passes `pressed` or `value`.
- A group without `multiple` always keeps exactly one option on. Pressing the one that is on changes nothing.

## Touch
- Every size gets a touch area of 48. Leave space around a toggle that stands alone.

## Accessibility
- MUST give an icon alone an `accessibilityLabel`. Checked by: TypeScript.
- MUST name the group with `accessibilityLabel`. Checked by: TypeScript.
- MUST NOT change the label with the state, such as "Bold on". The state is read by itself. Checked by: review (by hand).

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Double tap (VoiceOver, TalkBack) | Presses or releases it (`onPressedChange`); in a `ToggleGroup` chooses that item. |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and presses or releases it. The component adds no keys of its own. |

## Content
- One short word, or an icon everybody knows.

## Examples
### Correct
```tsx
<Toggle icon={Bold} accessibilityLabel="Bold" pressed={bold} onPressedChange={setBold} />
<ToggleGroup
  accessibilityLabel="Period"
  width="fill"
  options={[{ value: 'week', toggleText: 'Week' }, { value: 'month', toggleText: 'Month' }]}
  value={period}
  onValueChange={setPeriod}
/>
```
### Incorrect
```tsx
<Toggle toggleText="Notifications" pressed={on} onPressedChange={setOn} />  // WHY: a setting is a Switch
<ToggleGroup options={months} value={month} onValueChange={setMonth} />     // WHY: twelve options do not fit, use Select
```

## Agent rules
- MUST NOT use it for settings or answers in a form. Checked by: review (by hand).
- SHOULD have at most four options in a group. Checked by: review (by hand).

## Related
Use instead:
- Use Switch instead when it is a setting that applies at once.
- Use Tabs instead when each option has its own content.
- Use Select instead when there are five options or more.

Not in this system: `ToggleButton`, `ToggleGroupItem`, `ToggleChip` — use `Toggle`, or `options` of `ToggleGroup`.
