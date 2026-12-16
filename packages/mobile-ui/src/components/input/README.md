# Input

One line of text.

**Use it for** names, emails, amounts, search. Put it in a `Field`, which gives it a visible label.
**Do not use it for** long text (Textarea) or a choice from known options (Select, RadioButton).

```tsx
<Field label="Email" errorText={error}>
  <Input value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
</Field>
<Input accessibilityLabel="Search" placeholder="Search" leftAddon={<Icon as={Search} className="size-4" />} />
```

## Good to know
- Without a Field it needs `accessibilityLabel`. A placeholder disappears and is not a label.
- All `TextInput` props work. Set `keyboardType` and `autoComplete`, so the right keyboard and suggestions appear.
- `leftAddon` and `rightAddon` take an Icon of `size-4`, a short Text or a small icon Button.
- Inside a Bottom Sheet it moves above the keyboard by itself.

## InputAddonButton and InputCheck

A small button, or a green check, for `rightAddon`. The button looks small and has a touch area of 48.

```tsx
<Input accessibilityLabel="Coupon" rightAddon={<InputAddonButton buttonText="Apply" onPress={apply} />} />
```
