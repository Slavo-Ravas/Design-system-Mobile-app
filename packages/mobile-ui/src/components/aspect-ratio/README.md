---
name: AspectRatio
import: "import { AspectRatio } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: "28:1540"
aliases: picture frame, image ratio, video frame, 16:9
spec-version: 3
---

# AspectRatio

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
Keeps the shape of a picture or video while its width changes.

## When to use
- Photos, videos, maps.

## When NOT to use
- Text, which needs to grow with the system text → `Card`.

## Anatomy
A gray rounded frame with one child.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `ratio` | `${number}:${number}` | `'1:1'` | Ratio | Width to height, such as `16:9`. Any two numbers work |
| `className` | `string` | none | none | Position in the layout only |

It also takes the props of `View`. The picture goes to `children`.

Allowed values of Figma Ratio: 1-1, 4-3, 3-4, 5-4, 4-5, 3-2, 2-3, 16-10, 10-16, 16-9, 9-16, 2-1, 1-2, 1.618-1, 1-1.618, 21-9, 9-21.

| Figma value | In code |
|---|---|
| `1-1` | A square, the default. |
| `4-3` | An ordinary photo. |
| `3-4` | The same, standing. |
| `5-4` | Almost a square. |
| `4-5` | The same, standing. |
| `3-2` | A photo from a camera. |
| `2-3` | The same, standing. |
| `16-10` | A wide screen. |
| `10-16` | The same, standing. |
| `16-9` | A video. |
| `9-16` | A video shot with a phone. |
| `2-1` | A wide banner. |
| `1-2` | The same, standing. |
| `1.618-1` | The golden ratio. |
| `1-1.618` | The same, standing. |
| `21-9` | A film. |
| `9-21` | The same, standing. |

Do NOT use: `source`, `width`, `height`, `aspectRatio` — they don't exist.

## Invalid combinations
- `ratio` with a height in `className` — MUST NOT be used together: the shape would change. Checked by: manual (review by hand).

## Behavior
- It takes the full width and works out the height. What does not fit is cut.
- The space is there before the picture loads, so nothing jumps.

## Touch
- It is not pressed.

## Accessibility
- MUST have an `accessibilityLabel` on the picture inside when it says something. Checked by: assisted (screen-reader check `scripts/a11y-check.mjs`, then review by hand).

## Keyboard and system input
Takes no keyboard input: it is not focusable and has no action.

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.muted` | `bg-muted` | Quiet areas that are not the action: track of Tabs and Slider, background of images, avatars and icons, table footer, active tab in Bottom Navigation. |
| `radius.md` | `rounded-md` | Default controls: buttons, fields, toggles, toasts, images, Skeleton. |

## Content
- The main thing in the middle of the picture, because the edges may be cut.

## Examples
### Correct
```tsx
<AspectRatio ratio="16:9">
  <Image source={photo} accessibilityLabel="The new office" className="size-full" />
</AspectRatio>
```
### Incorrect
```tsx
<AspectRatio ratio={16 / 9} />     // WHY: the ratio is a text: "16:9"
```

## Agent rules
- MUST give the child `className="size-full"`. Checked by: manual (review by hand).
- SHOULD use one ratio for all pictures in a list. Checked by: manual (review by hand).

## Related
Not in this system: `ImageFrame`, `ResponsiveImage` — use `AspectRatio` with `Image`.

Works with: `Carousel`, `Card`.
