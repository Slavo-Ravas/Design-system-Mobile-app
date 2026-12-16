# Progress

How much of something is done.

**Use it for** uploads, downloads, steps with a known end.
**Do not use it for** waiting of unknown length (Spinner, Skeleton).

```tsx
<Progress percent={60} accessibilityLabel="Uploading" />
```

`percent` is 0 to 100. Write the number next to it if it matters.
