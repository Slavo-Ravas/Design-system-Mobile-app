# InputComplex

An input with its label inside.

**Use it for** sign-in and payment forms with a few important fields.
**Do not use it for** mixing with Input plus Field in one form. Choose one kind.

```tsx
<InputComplex label="Phone" prefix="+421" value={phone} onChangeText={setPhone} rightAddon={<InputCheck />} />
```

The label moves up once the field is active or filled, so it never disappears. For help or error text put it in a Field without a label.
