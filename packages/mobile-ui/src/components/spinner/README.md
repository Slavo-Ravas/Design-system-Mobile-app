# Spinner

Shows that something is happening and the length is unknown.

**Use it** for short waits, usually 1 to 10 seconds.
**Do not use it** inside Button (use `loading`), or for long waits where progress is known.

```tsx
<Spinner size={6} accessibilityLabel="Loading orders" />
```

`size` is the Figma step: 3, 4, 5, 6 or 8 (12, 16, 20, 24 or 32 points). With reduced motion it fades instead of turning.
