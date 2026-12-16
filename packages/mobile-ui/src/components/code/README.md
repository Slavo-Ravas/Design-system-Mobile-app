# Code

`InlineCode` marks a short piece of code in text, `Code` shows several lines.

**Use it for** technical content.
**Do not use it for** anything else. Most apps never need it.

```tsx
<InlineCode text="npm install" />
<Code text={source} />
```

Long lines scroll sideways. The text can be selected and copied. It uses the monospace font of the system.
