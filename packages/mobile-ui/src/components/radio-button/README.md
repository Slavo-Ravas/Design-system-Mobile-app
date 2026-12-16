# RadioButton

Exactly one choice from a few options that are all visible.

**Use it for** two to four options.
**Do not use it for** more options (Select), any number of choices (Checkbox), or on and off (Switch).

```tsx
<RadioGroup accessibilityLabel="Plan" value={plan} onValueChange={setPlan}>
  <RadioButton value="starter" label="Starter" description="For small teams." />
  <RadioButton value="pro" label="Pro" />
</RadioGroup>
```

A RadioButton works only inside a RadioGroup. The group holds the value and tells screen readers what the question is.
