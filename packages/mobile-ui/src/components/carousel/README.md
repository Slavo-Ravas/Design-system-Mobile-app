---
name: Carousel
import: "import { Carousel, CarouselItem } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: "241:1368"
aliases: gallery, slider, swipe, photos, slideshow
spec-version: 3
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

| Value | Meaning | Figma value |
|---|---|---|
| `1` | One slide. The usual choice. | `sm` |
| `2` | Two slides. | `md` |
| `3` | Three small slides. | `lg` |

Allowed values of orientation: horizontal, vertical.

| Value | Meaning | Figma value |
|---|---|---|
| `horizontal` | Swiped to the sides. | `horizontal` |
| `vertical` | Swiped up and down, needs `height`. | `vertical` |

Allowed values of Figma Breakpoint: lg, md, sm.

| Figma value | In code |
|---|---|
| `lg` | `itemsPerView={3}`. |
| `md` | `itemsPerView={2}`. |
| `sm` | `itemsPerView={1}`. |

Do NOT use: `autoPlay`, `loop`, `data`, `renderItem`, `interval` — they don't exist.

`CarouselItem`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `children` | `ReactNode` | required | none | One slide |
| `className` | `string` | none | none | Position in the layout only |

## Invalid combinations
- `orientation="vertical"` on a screen that scrolls — MUST NOT be used together: the finger would not know what to move. Checked by: manual (review by hand).
- `showButtons={false}` with an empty position — MUST NOT be used together: nothing would say there is more. Checked by: manual (review by hand).

## Behavior
- A swipe moves by one slide and stops on it.
- It does not move by itself.
- The arrows are under the slides, not beside them, so the pictures use the full width.
- It draws all slides at once.

## Touch
- The arrows have a touch area of 48.

## Accessibility
- MUST keep the arrows, or offer another way to move, because swiping does not work with a screen reader on. Checked by: manual (review by hand).
- MUST translate `formatPosition`, `previousLabel` and `nextLabel`. Checked by: manual (review by hand).
- The new position is announced.

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Swipe sideways | Moves to the previous or next slide. |
| Double tap (VoiceOver, TalkBack) | On Previous or Next (`previousLabel`, `nextLabel`): moves one slide; the position between them updates. |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and presses it. The component adds no keys of its own. |

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.card` | `bg-card` | Surface of a Card and of Carousel slides. |
| `color.muted-foreground` | `text-muted-foreground` | Supporting text: descriptions, help text, placeholders, dates, inactive tabs. |
| `color.border` | `border-border` | Dividing lines and outlines of things that are not form controls: Divider, Card, Table, Accordion, bars. |
| `text.sm` | `text-sm` | Default interface text: labels, buttons, fields, list rows, help text. |
| `radius.xl` | `rounded-xl` | Cards and Carousel slides. |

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
- MUST NOT hide anything people need in a later slide. Checked by: manual (review by hand).
- SHOULD have at most about ten slides. Checked by: manual (review by hand).

## Related
Use instead:
- Use ScrollArea instead when it is a row of small things such as chips.

Not in this system: `Slideshow`, `Swiper`, `CarouselContent`, `CarouselNext` — use `Carousel` with `CarouselItem`.
