# Pagination

Moving between numbered pages.

**Use it for** results people return to by number, such as pages of a document.
**Do not use it for** lists and feeds. On a phone load more while scrolling.

```tsx
<Pagination page={page} pageCount={10} onPageChange={setPage} />
```

**This is a web pattern.** It is here because it is in Figma. A normal list should not use it.

It shows at most three numbers. `showLabels` adds the words Previous and Next.
