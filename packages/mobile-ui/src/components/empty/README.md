---
name: Empty
import: "import { Empty } from '@vacuumlabs/mobile-ui'"
group: Feedback
figma-node: "18672:2962"
aliases: empty state, no results, no data, blank slate
spec-version: 1
---

# Empty

## Purpose
Says why there is nothing to show and what to do next.

## When to use
- An empty list, no search results, filters that match nothing.

## When NOT to use
- A request that failed → `Alert` with "Try again".
- Content that is still loading → `Skeleton`.

## Anatomy
In the middle, under each other: `[icon or media] title, description [children]`.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `title` | `string` | none | Show Title + Title Text | |
| `description` | `string` | none | Show Description + Description Text | |
| `icon` | `LucideIcon` | none | Show Media | In a gray box |
| `media` | `ReactNode` | none | Show Media | Instead of `icon`: an Avatar or AvatarGroup. |
| `children` | `ReactNode` | none | none | One to three Buttons, or an Input. |
| `className` | `string` | none | none | Position in the layout only |

Do NOT use: `action`, `image`, `buttonText`, `illustration` — they don't exist.

## Invalid combinations
- `icon` with `media` — MUST NOT be used together: only `media` would be shown.

## Behavior
- It does not fill the screen. The screen puts it in the middle of the free space.

## Touch
- It is not pressed. The buttons inside have their own touch area.

## Accessibility
- The title is read as a heading. The icon is skipped.
- SHOULD be announced after a search, because the change is easy to miss: `AccessibilityInfo.announceForAccessibility`.

## Content
- Title: what is missing, "No expenses yet". Description: one sentence on how to change it.
- After a search repeat the text: "Nothing found for “taxi”".

## Examples
### Correct
```tsx
<Empty icon={Receipt} title="No expenses yet" description="Add the first one and send it for approval.">
  <Button buttonText="Add expense" onPress={create} />
</Empty>
```
### Incorrect
```tsx
<Empty title="Something went wrong" />      // WHY: a failure is an Alert with "Try again"
<Empty title="No data" />                   // WHY: it says neither why nor what to do
```

## Agent rules
- MUST be handled for every list and every search. Checked by: review (by hand).
- SHOULD offer one next step. After filtering it is "Clear filters".

## Related
Use instead:
- Use Alert instead when loading failed.
- Use Skeleton instead when the content is on its way.

Not in this system: `EmptyState`, `NoResults`, `EmptyTitle` — use `Empty` with `title` and `description`.

Works with: `Button`, `Avatar` in `media`.
