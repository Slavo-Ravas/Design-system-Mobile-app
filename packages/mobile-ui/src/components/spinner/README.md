---
name: Spinner
import: "import { Spinner } from '@vacuumlabs/mobile-ui'"
group: Feedback
figma-node: "18665:25956"
aliases: loader, loading, activity indicator
spec-version: 3
---

# Spinner

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
Shows that something is happening and the length is unknown.

## When to use
- Short waits, usually 1 to 10 seconds.
- Loading more rows at the end of a list.

## When NOT to use
- Inside a button → `loading` of `Button`.
- The first loading of a screen with a known layout → `Skeleton`.
- A known length → `Progress`.

## Anatomy
One turning icon.

## Variants & props
Variants: none.
Sizes: 3, 4, 5, 6, 8.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `size` | `3 \| 4 \| 5 \| 6 \| 8` | `6` | Size | Figma size step. 4 is 16 points, 8 is 32 points. |
| `accessibilityLabel` | `string` | none | none | Read by screen readers. Leave out when the control around it already says it is busy. |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of size: 3, 4, 5, 6, 8.

| Value | Meaning | Figma value |
|---|---|---|
| `3` | 12 points. | `3` |
| `4` | 16 points, next to small text. | `4` |
| `5` | 20 points. | `5` |
| `6` | 24 points, the usual size. | `6` |
| `8` | 32 points, alone in the middle of a screen. | `8` |

Allowed values of Figma Spin Degree (for animation): 0, 90, 180, 270.

| Figma value | In code |
|---|---|
| `0` | Only for the animation in Figma. |
| `90` | Only for the animation in Figma. |
| `180` | Only for the animation in Figma. |
| `270` | Only for the animation in Figma. |

Do NOT use: `color`, `"small"`, `"large"`, `animating` — they don't exist.

## Invalid combinations
- `Spinner` with `Skeleton` on one screen — MUST NOT be used together: two signs for one waiting. Checked by: manual (review by hand).

## Behavior
- With reduced motion it fades instead of turning.
- Change the color with `className`, such as `text-muted-foreground`.

## Touch
- It is not pressed.

## Accessibility
- MUST have an `accessibilityLabel` when nothing around it says that it is busy. Checked by: manual (review by hand).
- Without a label screen readers skip it. That is right inside a control that already says it is busy.

## Keyboard and system input
Takes no keyboard input: it is not focusable and has no action. Screen readers hear that something is loading.

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

No tokens of its own: it takes its look from the components inside it or from the screen.

## Content
- No text, or one line under it for waits over a few seconds: "Checking the payment".

## Examples
### Correct
```tsx
<Spinner size={8} accessibilityLabel="Loading orders" />
```
### Incorrect
```tsx
<Spinner size="large" />                       // WHY: sizes are 3, 4, 5, 6 and 8
<Button buttonText="Save" leftIcon={Spinner} /> // WHY: use loading
```

## Agent rules
- MUST be replaced by `Alert` when the waiting ends with a failure. Checked by: manual (review by hand).
- SHOULD NOT cover a whole screen that already has content. Checked by: manual (review by hand).

## Related
Use instead:
- Use Skeleton instead when the layout of the content is known.
- Use Progress instead when the length is known.

Not in this system: `Loader`, `ActivityIndicator`, `LoadingIndicator`, `LoadingSpinner`, `CircularProgress` — use `Spinner`.
