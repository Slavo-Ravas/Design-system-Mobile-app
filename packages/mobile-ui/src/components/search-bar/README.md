# Search

`SearchInput` is the field, `SearchBar` adds a back button or a text action, `SearchTopBar` is the top of a search screen.

**Use it for** searching in the app.
**Do not use it for** other text (Input).

```tsx
<SearchTopBar placeholder="Search" value={query} onChangeText={setQuery} onBackPress={goBack} scroll={scrolled} />
```

The cross clears the text. `loading` replaces the magnifier with a spinner. `SearchTopBar` adds the safe area at the top, so use it instead of TopBar, not under it. `scroll` draws the line under it once the content is scrolled.
