---
name: Progress
import: "import { Progress } from '@vacuumlabs/mobile-ui'"
group: Feedback
figma-node: "296:4740"
aliases: progress bar, upload, percentage, steps
spec-version: 3
---

# Progress

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
Shows how much of something is done.

## When to use
- Uploads, downloads, steps with a known end, a used part of a limit.

## When NOT to use
- Waiting of an unknown length → `Spinner`.
- The first loading of a screen → `Skeleton`.
- A value people set → `Slider`.

## Anatomy
A track filled from the left.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `percent` | `number` | required | Percent | How much is done, from 0 to 100. |
| `accessibilityLabel` | `string` | required | none | What is being done, for example "Uploading photos". |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of Figma Percent: 100%, 75%, 50%, 25%, 0%.

| Figma value | In code |
|---|---|
| `100%` | `percent={100}`. |
| `75%` | `percent={75}`. |
| `50%` | `percent={50}`. |
| `25%` | `percent={25}`. |
| `0%` | `percent={0}`. |

Do NOT use: `value`, `max`, `indeterminate`, `label`, `color` — they don't exist.

## Invalid combinations
- `Progress` with a `Spinner` for the same thing — MUST NOT be used together: one of them is enough. Checked by: manual (review by hand).

## Behavior
- `percent` can be any number. It is kept between 0 and 100.
- A change is animated, without animation when reduced motion is on.

## Touch
- It is not pressed.

## Accessibility
- MUST have an `accessibilityLabel` that says what is being done. Checked by: automated (TypeScript, in `npm run check`).
- MUST be read with its percentage. Checked by: automated (test `progress.test.tsx`, in `npm run check`).

## Keyboard and system input
Takes no keyboard input: it is not focusable and has no action. Screen readers read its value.

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.primary` | `bg-primary` | The one main action and the chosen state: default Button, Floating Button, checked Checkbox, Radio and Switch, active tab, border of a focused field. |

## Content
- Write the number or the step next to it when it matters: "3 of 5 photos".

## Examples
### Correct
```tsx
<Progress percent={60} accessibilityLabel="Uploading photos" />
```
### Incorrect
```tsx
<Progress value={0.6} />                                         // WHY: the prop is percent, from 0 to 100, and the name is missing
<Progress percent={fake} accessibilityLabel="Loading" />         // WHY: do not invent the progress, use Spinner
```

## Agent rules
- MUST show real progress only. Checked by: manual (review by hand).
- SHOULD offer Cancel for work longer than about 10 seconds. Checked by: manual (review by hand).

## Related
Use instead:
- Use Spinner instead when the length is unknown.

Not in this system: `ProgressBar`, `Stepper`, `ProgressCircle`, `ProgressIndicator`, `LinearProgress` — use `Progress`, or `RadialChart` with `max` for a ring.
