# Checkbox

Turns one option on or off, independent of the others.

**Use it for** consent, or choosing any number of options from a list.
**Do not use it for** a setting that takes effect at once (Switch) or exactly one choice (RadioButton).

```tsx
<Checkbox label="I agree to the terms" checked={agreed} onCheckedChange={setAgreed} />
<Checkbox box label="Newsletter" description="Once a month." checked={news} onCheckedChange={setNews} />
```

## Good to know
- The whole row can be pressed. Without `label` it does not compile until it has `accessibilityLabel`.
- `box` draws a border around the row. `controlPosition="right"` moves the checkbox to the other side.
- Keep at least 16 points between rows without a description, so their touch areas do not overlap.

## CheckboxGroup

Checkboxes that belong together, with a name for screen readers.

```tsx
<CheckboxGroup accessibilityLabel="Notifications">
  <Checkbox label="E-mail" checked={email} onCheckedChange={setEmail} />
</CheckboxGroup>
```
