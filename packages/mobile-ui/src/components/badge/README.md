# Badge

A short status or category. It cannot be pressed.

**Use it for** one or two words: New, Paid, Pending.
**Do not use it for** actions (Button) or whole sentences (Alert).

```tsx
<Badge variant="success" label="Paid" />
<Badge variant="verified" label="Verified" />
```

White text on `success`, `pending`, `info` and `verified` has low contrast. The color must not be the only place that carries the information.
