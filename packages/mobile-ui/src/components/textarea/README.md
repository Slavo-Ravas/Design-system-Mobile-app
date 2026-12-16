# Textarea

Text with more than one line.

**Use it for** messages, notes and descriptions.
**Do not use it for** short values such as a name (Input).

```tsx
<Field label="Message">
  <Textarea value={message} onChangeText={setMessage} maxLength={500} />
</Field>
```

It grows with the text. Give it `className="max-h-40"` to make it scroll inside instead.

## Addons

`topAddon` and `bottomAddon` are rows inside the frame, for example a counter and a Send button.

```tsx
<Textarea
  accessibilityLabel="Message"
  bottomAddon={<Text variant="muted">{text.length}/280</Text>}
/>
```
