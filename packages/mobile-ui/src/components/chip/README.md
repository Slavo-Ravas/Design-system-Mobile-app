# Chip

A small option that can be on or off.

**Use it for** filters above a list.
**Do not use it for** a status (Badge), an action (Button) or a form (Checkbox).

```tsx
<Chip label="Nearby" icon={MapPin} selected={nearby} onSelectedChange={setNearby} />
```

More chips than fit go in a horizontal ScrollArea. An icon alone needs `accessibilityLabel`.
