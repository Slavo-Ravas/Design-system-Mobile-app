---
name: Carousel
import: "import { Carousel, CarouselItem } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: "241:1368"
aliases: gallery, slider, swipe, photos, slideshow
spec-version: 2
---

# Carousel

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
Pictures or cards people swipe through.

## When to use
- Photos of one thing, a few equal suggestions.

## When NOT to use
- Important content, because many people never swipe → `Item` rows or `Card`.
- Dozens of pictures → FlashList in the app.

## Anatomy
The slides, under them the arrows and the position between them.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `children` | `ReactNode` | required | none | CarouselItems. |
| `itemsPerView` | `1 \| 2 \| 3` | `1` | Breakpoint | How many slides are visible at once. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Orientation | |
| `height` | `number` | `320` | none | Height of the window. Needed only for a vertical carousel. |
| `showButtons` | `boolean` | `true` | none | Arrows under the slides. Swiping works with or without them. |
| `formatPosition` | `(current: number, total: number) => string` | "Slide 1 of 3" | none | Text under the slides. Return an empty text to hide it. Translate it |
| `previousLabel` | `string` | `'Previous slide'` | none | Read by screen readers. Translate it |
| `nextLabel` | `string` | `'Next slide'` | none | Read by screen readers. Translate it |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of itemsPerView: 1, 2, 3.
- `1` — one slide. The usual choice.
- `2` — two slides.
- `3` — three small slides.

Allowed values of orientation: horizontal, vertical.
- `horizontal` — swiped to the sides.
- `vertical` — swiped up and down, needs `height`.

Allowed values of Figma Breakpoint: lg, md, sm.
- `lg` — `itemsPerView={3}`.
- `md` — `itemsPerView={2}`.
- `sm` — `itemsPerView={1}`.

Do NOT use: `autoPlay`, `loop`, `data`, `renderItem`, `interval` — they don't exist.

`CarouselItem`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `children` | `ReactNode` | required | none | One slide |
| `className` | `string` | none | none | Position in the layout only |

## Invalid combinations
- `orientation="vertical"` on a screen that scrolls — MUST NOT be used together: the finger would not know what to move.
- `showButtons={false}` with an empty position — MUST NOT be used together: nothing would say there is more.

## Behavior
- A swipe moves by one slide and stops on it.
- It does not move by itself.
- The arrows are under the slides, not beside them, so the pictures use the full width.
- It draws all slides at once.

## Touch
- The arrows have a touch area of 48.

## Accessibility
- MUST keep the arrows, or offer another way to move, because swiping does not work with a screen reader on. Checked by: review (by hand).
- MUST translate `formatPosition`, `previousLabel` and `nextLabel`. Checked by: review (by hand).
- The new position is announced.

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Swipe sideways | Moves to the previous or next slide. |
| Double tap (VoiceOver, TalkBack) | On Previous or Next (`previousLabel`, `nextLabel`): moves one slide; the position between them updates. |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and presses it. The component adds no keys of its own. |

## Content
- Every slide makes sense alone.

## Examples
### Correct
```tsx
<Carousel itemsPerView={2}>
  {photos.map((photo) => (
    <CarouselItem key={photo.id}>
      <Image source={photo.source} accessibilityLabel={photo.description} className="aspect-square" />
    </CarouselItem>
  ))}
</Carousel>
```
### Incorrect
```tsx
<Carousel autoPlay>{offers}</Carousel>     // WHY: there is no autoPlay, people would not finish reading
```

## Agent rules
- MUST NOT hide anything people need in a later slide. Checked by: review (by hand).
- SHOULD have at most about ten slides. Checked by: review (by hand).

## Related
Use instead:
- Use ScrollArea instead when it is a row of small things such as chips.

Not in this system: `Slideshow`, `Swiper`, `CarouselContent`, `CarouselNext` — use `Carousel` with `CarouselItem`.
