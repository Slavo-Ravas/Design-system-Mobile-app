# Icon

Draws a Lucide icon in a token color.

**Use it** inside components and next to text.
**Do not use it** as something to press. Use `Button` with `version="icon"`.

```tsx
<Icon as={Check} className="size-4 text-primary" />
```

Screen readers skip icons. If an icon carries meaning on its own, put that meaning in nearby text.
Figma names match Lucide: `Icon / Send` is `Send`.
