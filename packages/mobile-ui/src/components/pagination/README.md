---
name: Pagination
import: "import { Pagination } from '@vacuumlabs/mobile-ui'"
group: Navigation
figma-node: "208:1701"
aliases: pages, page numbers, next page
spec-version: 1
---

# Pagination

## Purpose
Moving between numbered pages.

## When to use
- Results people return to by number, such as pages of a document.

## When NOT to use
- Lists and feeds → load more while scrolling, with FlashList in the app.
- Pictures → `Carousel`.

## Anatomy
Previous, at most three page numbers with dots around them, Next.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `page` | `number` | required | none | Current page, counted from 1. |
| `pageCount` | `number` | required | none | How many pages there are |
| `onPageChange` | `(page: number) => void` | required | none | Gets the number of the page |
| `showLabels` | `boolean` | `false` | none | Writes Previous and Next next to the arrows. They need about 350 points of width. |
| `formatPage` | `(page: number, pageCount: number) => string` | `(current, total) => 'Page ${current} of ${total}'` | none | How screen readers say a page. Translate it |
| `disabled` | `boolean` | `false` | none | |
| `previousLabel` | `string` | `'Previous'` | none | Translate it |
| `nextLabel` | `string` | `'Next'` | none | Translate it |
| `className` | `string` | none | none | Position in the layout only |

Do NOT use: `total`, `currentPage`, `pageSize`, `siblingCount` — they don't exist.

## Invalid combinations
- `Pagination` with loading while scrolling — MUST NOT be used together: nobody would know where a page ends.

## Behavior
- Pages are counted from 1. Previous is off on the first page, Next on the last one.
- `showLabels` needs about 350 points of width.
- This is a web pattern, kept because it is in Figma.

## Touch
- The buttons look 36 high and have a touch area 48 high. They are 4 points apart, so it does not grow to the sides.

## Accessibility
- MUST translate `previousLabel`, `nextLabel` and `formatPage`. Checked by: review (by hand).
- Screen readers read "Page 2 of 10, button, selected".

## Content
- Only numbers. With `showLabels` one word at each side.

## Examples
### Correct
```tsx
<Pagination page={page} pageCount={10} onPageChange={setPage} />
```
### Incorrect
```tsx
<Pagination page={0} pageCount={10} onPageChange={setPage} />   // WHY: the first page is 1
```

## Agent rules
- MUST NOT use it under an ordinary list. Checked by: review (by hand).
- SHOULD scroll to the top after the page changes.

## Related
Use instead:
- Use Carousel instead when people go through pictures.

Not in this system: `Breadcrumb`, `LoadMore` — use `TopBar` with a way back, and FlashList for loading more.
