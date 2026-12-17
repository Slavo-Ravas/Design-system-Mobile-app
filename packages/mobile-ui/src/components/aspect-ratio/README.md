---
name: AspectRatio
import: "import { AspectRatio } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: "28:1540"
aliases: picture frame, image ratio, video frame, 16:9
spec-version: 1
---

# AspectRatio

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
- `1-1` — a square, the default.
- `4-3` — an ordinary photo.
- `3-4` — the same, standing.
- `5-4` — almost a square.
- `4-5` — the same, standing.
- `3-2` — a photo from a camera.
- `2-3` — the same, standing.
- `16-10` — a wide screen.
- `10-16` — the same, standing.
- `16-9` — a video.
- `9-16` — a video shot with a phone.
- `2-1` — a wide banner.
- `1-2` — the same, standing.
- `1.618-1` — the golden ratio.
- `1-1.618` — the same, standing.
- `21-9` — a film.
- `9-21` — the same, standing.

Do NOT use: `source`, `width`, `height`, `aspectRatio` — they don't exist.

## Invalid combinations
- `ratio` with a height in `className` — MUST NOT be used together: the shape would change.

## Behavior
- It takes the full width and works out the height. What does not fit is cut.
- The space is there before the picture loads, so nothing jumps.

## Touch
- It is not pressed.

## Accessibility
- MUST have an `accessibilityLabel` on the picture inside when it says something. Checked by: review (by hand).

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
- MUST give the child `className="size-full"`. Checked by: review (by hand).
- SHOULD use one ratio for all pictures in a list.

## Related
Not in this system: `ImageFrame`, `ResponsiveImage` — use `AspectRatio` with `Image`.

Works with: `Carousel`, `Card`.
