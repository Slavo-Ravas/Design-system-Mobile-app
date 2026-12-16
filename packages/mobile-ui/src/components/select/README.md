# Select

One choice from a list. Opens a Bottom Sheet, because a small drop-down menu is a web pattern.

**Use it for** five or more options.
**Do not use it for** two to four options (RadioButton shows them all at once), on and off (Switch), or long lists that need search.

```tsx
<Field label="Country">
  <Select placeholder="Choose" options={[{ value: 'sk', label: 'Slovakia' }]} value={country} onValueChange={setCountry} />
</Field>
```

## Good to know
- Options can be grouped: `options={[{ label: 'Europe', options: [...] }]}`.
- The title of the sheet is `title`, or the label of the Field.
- The sheet closes after a choice. Translate `closeLabel`.
- The app must be wrapped in `MobileUIProvider`.
