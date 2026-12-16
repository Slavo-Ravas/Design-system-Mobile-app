# ScrollArea

A frame with its own scrolling.

**Use it for** a row of chips or pictures that scrolls sideways.
**Do not use it for** a whole screen (ScrollView of the app) or long lists (FlashList).

```tsx
<ScrollArea orientation="horizontal">{chips}</ScrollArea>
```

**A vertical one is a web pattern.** Scrolling inside a scrolling screen is hard to control with a finger. The scroll bar is the one of the system, so it hides by itself on iOS.
