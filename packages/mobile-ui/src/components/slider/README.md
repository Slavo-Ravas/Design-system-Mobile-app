---
name: Slider
import: "import { Slider } from '@vacuumlabs/mobile-ui'"
group: Forms
figma-node: "17382:13106"
aliases: range, range slider, volume, price range
spec-version: 3
---

# Slider

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
Choosing an approximate number, or a range of two numbers, by dragging.

## When to use
- Volume, brightness, a price range in a filter.

## When NOT to use
- An exact number → `Input` with `keyboardType="number-pad"`.
- Two to four steps → `ToggleGroup`.

## Anatomy
A track with one thumb, or two for a range.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `value` | `number \| [number, number]` | required | Range | One number, or two for a range |
| `onValueChange` | `(value: number) => void \| (value: [number, number]) => void` | required | none | Gets the same shape as `value` |
| `accessibilityLabel` | `string \| [string, string]` | required | none | A name, or a pair of names for a range |
| `min` | `number` | `0` | none | |
| `max` | `number` | `100` | none | |
| `step` | `number` | `1` | none | The smallest change |
| `disabled` | `boolean` | `false` | none | |
| `formatValue` | `(value: number) => string` | `String` | none | How screen readers say the value, for example with a unit |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of Figma Range: false, true.

| Figma value | In code |
|---|---|
| `false` | `value` is a number. |
| `true` | `value` is a pair of numbers. |

Do NOT use: `defaultValue`, `minimumValue`, `maximumValue`, `onSlidingComplete`, `showValue` — they don't exist.

## Invalid combinations
- A pair in `value` with one name in `accessibilityLabel` — MUST NOT be used together: both thumbs would have the same name. Checked by: manual (review by hand).

## Behavior
- It does not write the value. Show it as text next to the slider.
- It does not take its name or `disabled` from a `Field` around it.
- The ends of a range do not cross.
- `onValueChange` is called while dragging. Wait with slow work, such as loading results.

## Touch
- The whole strip, 48 high, reacts to a tap and a drag. Moving up and down still scrolls the page. Do not place it at the very edge of the screen, where the back gesture starts.

## Accessibility
- MUST have an `accessibilityLabel`. For a range give a pair: "Lowest price", "Highest price". Checked by: automated (TypeScript, in `npm run check`).
- MUST show the value as text too. Checked by: manual (review by hand).
- With a screen reader a swipe up or down moves it by one step, but at least by a twentieth of the range.

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Drag the thumb | Changes the value by `step`. |
| Swipe up or down (VoiceOver, TalkBack) | Raises or lowers the value by `step`, at least by a twentieth of the range. |

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.background` | `bg-background` | Canvas of a screen and of the bars, sheets and tables that sit on it. |
| `color.primary` | `bg-primary`, `border-primary` | The one main action and the chosen state: default Button, Floating Button, checked Checkbox, Radio and Switch, active tab, border of a focused field. |
| `color.muted` | `bg-muted` | Quiet areas that are not the action: track of Tabs and Slider, background of images, avatars and icons, table footer, active tab in Bottom Navigation. |
| `color.focus-ring` | `ring-focus-ring` | Ring around the control that has keyboard focus. |
| `shadow.sm` | `shadow-sm` | Slightly raised surfaces: Card, Calendar, active tab, Slider thumb. |

## Content
- Write the value with its unit: "20 to 80 EUR".

## Examples
### Correct
```tsx
<Text variant="small">{`${price[0]} to ${price[1]} EUR`}</Text>
<Slider
  accessibilityLabel={['Lowest price', 'Highest price']}
  value={price}
  onValueChange={setPrice}
  max={500}
  step={10}
  formatValue={(value) => `${value} EUR`}
/>
```
### Incorrect
```tsx
<Slider accessibilityLabel="Year of birth" min={1920} max={2026} value={year} onValueChange={setYear} />  // WHY: an exact value is hard to hit
```

## Agent rules
- MUST NOT use it for amounts of money people pay or send. Checked by: manual (review by hand).
- SHOULD choose a `step` that gives at most about 50 positions. Checked by: manual (review by hand).

## Related
Use instead:
- Use Input instead when the number must be exact.

Not in this system: `RangeSlider`, `Range` — use `Slider` with a pair in `value`.
