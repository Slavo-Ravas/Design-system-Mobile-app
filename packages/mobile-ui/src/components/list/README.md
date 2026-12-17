---
name: List
import: "import { List } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: "26:281"
aliases: bullets, bullet points, numbered list, ordered list
spec-version: 3
---

# List

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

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

## Keyboard and system input
Takes no keyboard input: it is not focusable and has no action.

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

No tokens of its own: it takes its look from the components inside it or from the screen.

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
- MUST NOT be used for anything people press. Checked by: manual (review by hand).

## Related
Use instead:
- Use Item instead when the rows are things people open.

Not in this system: `BulletList`, `OrderedList`, `UnorderedList` — use `List`, with `ordered` for numbers.
