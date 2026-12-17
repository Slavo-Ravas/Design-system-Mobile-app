---
name: Skeleton
import: "import { Skeleton, SkeletonBlock } from '@vacuumlabs/mobile-ui'"
group: Feedback
figma-node: "295:462"
aliases: loading placeholder, shimmer, content loader
spec-version: 3
---

# Skeleton

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
Gray shapes in the place of content that is loading for the first time.

## When to use
- The first loading of a screen whose layout is known.

## When NOT to use
- After an action → `loading` of `Button`.
- Loading again what is already shown → keep the old content.
- An unknown layout → `Spinner`.

## Anatomy
Ready shapes in `Skeleton`, or your own from `SkeletonBlock`.

## Variants & props
Variants: default, card, text.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `variant` | `'default' \| 'card' \| 'text'` | `'default'` | Variant | `default` is a picture with two lines, `card` two lines over a large picture, `text` two lines. |
| `accessibilityLabel` | `string` | `'Loading'` | none | Read by screen readers. Translate it. |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of variant: default, card, text.

| Value | Meaning | Figma value |
|---|---|---|
| `default` | A round picture with two lines, for a row. | `default` |
| `card` | Two lines over a large picture. | `card` |
| `text` | Two lines. | `text` |

Do NOT use: `width`, `height`, `count`, `circle`, `"row"` — they don't exist.

`SkeletonBlock`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `className` | `string` | none | none | The size and shape of what will appear, such as `h-4 w-32` |

## Invalid combinations
- `Skeleton` with a `Spinner` on one screen — MUST NOT be used together: two signs for one waiting. Checked by: manual (review by hand).

## Behavior
- It pulses. With reduced motion it stands still.
- It has no time limit. The screen replaces it with the content, `Empty` or `Alert`.

## Touch
- It is not pressed.

## Accessibility
- MUST be read as one busy element, not as every shape. Checked by: automated (test `skeleton.test.tsx`, in `npm run check`).
- MUST translate `accessibilityLabel`. Checked by: manual (review by hand).
- `SkeletonBlock` alone is skipped. Put your own group of blocks in a view with one label.

## Keyboard and system input
Takes no keyboard input: it is not focusable and has no action. Screen readers hear that the content is loading.

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.accent` | `bg-accent` | Pressed or picked state of rows, chips, toggles and days, and the Skeleton. |
| `radius.md` | `rounded-md` | Default controls: buttons, fields, toggles, toasts, images, Skeleton. |

## Content
- No text.

## Examples
### Correct
```tsx
<Skeleton accessibilityLabel="Loading expenses" />
<SkeletonBlock className="h-12 w-full rounded-lg" />
```
### Incorrect
```tsx
<Button buttonText="Save" leftIcon={Skeleton} />   // WHY: an action that runs is Button loading
<Skeleton width={120} />                           // WHY: the size goes to className of SkeletonBlock
```

## Agent rules
- MUST have the shape and number of rows of the real content, so nothing jumps. Checked by: manual (review by hand).
- SHOULD NOT be shown for waits under about half a second. Checked by: manual (review by hand).

## Related
Use instead:
- Use Spinner instead when the layout is unknown or small.
- Use Progress instead when the length is known.

Not in this system: `Shimmer`, `Placeholder`, `ContentLoader`, `SkeletonLoader`, `LoadingPlaceholder` — use `Skeleton`.
