---
name: List
import: "import { List } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: "26:281"
aliases: bullets, bullet points, numbered list, ordered list
spec-version: 1
---

# List

## Purpose
Text with bullets or numbers.

## When to use
- Several short points in an article or help.
- Steps in an order, with `ordered`.

## When NOT to use
- Rows people press → `Item` or `ActionItem`.
- Data → FlashList in the app.

## Anatomy
A bullet or a number, then the text.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `items` | `string[]` | required | Text | One text for each point |
| `ordered` | `boolean` | `false` | none | |
| `className` | `string` | none | none | Position in the layout only |

Do NOT use: `children`, `renderItem`, `data`, `marker` — they don't exist.

## Invalid combinations
None.

## Behavior
- Lines that wrap stay under the text, not under the bullet.
- Points are only text. There are no lists inside lists.

## Touch
- It is not pressed.

## Accessibility
- Every point is read as one item. With `ordered` the number is read too.

## Content
- Two to seven points, all starting the same way, such as with a verb.

## Examples
### Correct
```tsx
<List items={['Choose a plan', 'Invite your team']} />
<List ordered items={['Open Settings', 'Choose Notifications']} />
```
### Incorrect
```tsx
<List items={contacts} />             // WHY: rows of data are Item in FlashList
<Text>• Choose a plan</Text>          // WHY: the second line would start under the bullet
```

## Agent rules
- MUST NOT be used for anything people press. Checked by: review (by hand).

## Related
Use instead:
- Use Item instead when the rows are things people open.

Not in this system: `BulletList`, `OrderedList`, `UnorderedList` — use `List`, with `ordered` for numbers.
