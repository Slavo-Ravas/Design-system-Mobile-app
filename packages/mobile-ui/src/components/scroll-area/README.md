---
name: ScrollArea
import: "import { ScrollArea } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: "18597:81811"
aliases: scroll view, horizontal scroll, overflow
spec-version: 1
---

# ScrollArea

## Purpose
A bordered frame with its own scrolling.

## When to use
- A row of small things that scrolls sideways.

## When NOT to use
- A whole screen → `ScrollView` from React Native, or `Screen` in the sample app.
- Long lists → FlashList in the app.
- Pictures that stop one by one → `Carousel`.

## Anatomy
A frame and the content inside. The system draws the scroll bar.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `children` | `ReactNode` | required | none | |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | Two components: Vertical, Horizontal | |
| `contentClassName` | `string` | none | none | Space around the content. |
| `className` | `string` | none | none | Size of the frame, such as `h-72` |

Allowed values of orientation: vertical, horizontal.
- `vertical` — needs a height in `className`.
- `horizontal` — as high as its content.

Do NOT use: `direction`, `horizontal`, `type`, `showsScrollbar` — they don't exist.

## Invalid combinations
- `orientation="vertical"` on a screen that scrolls — MUST NOT be used together: it is hard to move the right one with a finger.

## Behavior
- The scroll bar shows for a moment, so people see there is more. On Android it stays.
- A vertical one is a web pattern, kept because it is in Figma.

## Touch
- Leave enough space beside it, so people can still scroll the screen.

## Accessibility
- MUST NOT be the only sign that there is more content. Let the last item be cut in half. Checked by: review (by hand).

## Content
- Short things of the same kind.

## Examples
### Correct
```tsx
<ScrollArea orientation="horizontal" contentClassName="gap-2">
  <Chip label="Food" selected={food} onSelectedChange={setFood} />
  <Chip label="Travel" selected={travel} onSelectedChange={setTravel} />
</ScrollArea>
```
### Incorrect
```tsx
<ScrollArea className="h-72">{terms}</ScrollArea>   // WHY: long text in a small window is hard to read, open it in a full-screen BottomSheet
```

## Agent rules
- MUST NOT be the main scrolling of a screen. Checked by: review (by hand).
- SHOULD be horizontal.

## Related
Use instead:
- Use Carousel instead when each item should stop in its place.
- Use BottomSheet instead when there is a long text to read.

Not in this system: `ScrollBar`, `ScrollContainer` — use `ScrollArea`.
