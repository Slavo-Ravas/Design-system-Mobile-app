# Carousel

Pictures or cards people swipe through.

**Use it for** photos of one thing, a few equal suggestions.
**Do not use it for** important content: many people never swipe. Use a list.

```tsx
<Carousel itemsPerView={2}>
  {photos.map((photo) => (
    <CarouselItem key={photo.id}>
      <Image source={photo.source} className="aspect-square" />
    </CarouselItem>
  ))}
</Carousel>
```

The Breakpoint property in Figma is for browsers. Here it is `itemsPerView`.

The arrows are under the pictures, not beside them, so the pictures can use the full width. Screen reader users need the arrows or another way to move, so do not hide them without a reason.

It renders all items at once. For dozens of photos use FlashList in the app.
