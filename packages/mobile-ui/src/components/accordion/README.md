# Accordion

Questions that open to show their answer.

**Use it for** help, frequent questions, details most people skip.
**Do not use it for** content everyone needs (show it) or steps of a process.

```tsx
<Accordion
  items={[{ value: 'returns', label: 'Can I return it?', content: 'Yes, within 14 days.' }]}
/>
```

One item is open at a time, with `multiple` any number. `content` can be text or any component. With reduced motion it opens without animation.
