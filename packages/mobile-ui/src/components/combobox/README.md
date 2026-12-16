# Combobox

Choosing from a long list with a search.

**Use it for** countries, cities, banks: more than about 15 options. With `multiple` people can choose more.
**Do not use it for** up to about 15 options (Select) or 2 to 4 (RadioGroup).

```tsx
<Field label="City">
  <Combobox options={cities} value={city} onValueChange={setCity} />
</Field>
```

**This is rather a web pattern.** In Figma a menu opens under the field. Next to a phone keyboard there would be no room for it, so it opens a full-height sheet with the search on top.

The search ignores accents: "kosice" finds Košice. It needs `MobileUIProvider`. Outside Field give it a `title`.
