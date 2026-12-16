# Switch

Turns a setting on or off. It takes effect immediately.

**Use it for** settings such as notifications or dark mode.
**Do not use it for** a choice that is confirmed later with a button (Checkbox).

```tsx
<Switch label="Dark mode" checked={dark} onCheckedChange={setDark} controlPosition="right" />
```

It looks the same on iOS and Android. With reduced motion the thumb jumps instead of sliding.
