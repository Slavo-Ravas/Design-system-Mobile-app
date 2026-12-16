# Slider

Choosing a number, or a range, by dragging.

**Use it for** values where the exact number is not important: volume, price range.
**Do not use it for** exact numbers such as age or amount (Input).

```tsx
<Slider accessibilityLabel="Volume" value={volume} onValueChange={setVolume} />
<Slider accessibilityLabel={['Lowest price', 'Highest price']} max={500} step={10} value={range} onValueChange={setRange} />
```

Show the value next to it, the slider does not write it. Screen reader users change it by swiping up and down.
