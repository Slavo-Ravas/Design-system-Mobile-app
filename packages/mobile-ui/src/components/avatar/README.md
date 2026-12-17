---
name: Avatar
import: "import { Avatar, AvatarGroup } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: "17100:29935"
aliases: profile picture, user photo, initials, people
spec-version: 2
---

# Avatar

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
A person or a team in a small circle. `AvatarGroup` shows several, overlapping.

## When to use
- Profiles, lists of people, comments, approvers.

## When NOT to use
- Logos of services → `BrandIcon` from the icon sets.
- Pictures of things → `ItemMedia` or `AspectRatio`.

## Anatomy
A picture, or initials on a gray circle.

## Variants & props
Variants: none.
Sizes: 5, 6, 8, 10, 12.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `fallbackText` | `string` | required | Type=fallback + Fallback Text | One or two letters, shown without a picture or when it does not load. |
| `source` | `ImageSourcePropType` | none | Type=image | |
| `size` | `5 \| 6 \| 8 \| 10 \| 12` | `12` | Size | Figma size step. 12 is 48 points, 5 is 20 points. |
| `accessibilityLabel` | `string` | none | none | Name of the person. Leave out when the name is written next to the avatar. |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of size: 5, 6, 8, 10, 12.
- `5` — 20 points, next to small text.
- `6` — 24 points.
- `8` — 32 points, in dense rows.
- `10` — 40 points, in rows.
- `12` — 48 points, the usual size.

Allowed values of Figma Type: image, fallback.
- `image` — `source`.
- `fallback` — no `source`, or one that does not load.

Do NOT use: `name`, `src`, `shape`, `status`, `onPress`, `"large"` — they don't exist.

`AvatarGroup`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `avatars` | `Omit<AvatarProps, 'size' \| 'className'>[]` | required | Item 1 to Item 5 | The same props as `Avatar`, without `size` and `className` |
| `size` | `5 \| 6 \| 8 \| 10 \| 12` | `12` | none | |
| `accessibilityLabel` | `string` | none | none | Read instead of the single avatars, for example "Anna, Peter and 3 others". |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of size: 5, 6, 8, 10, 12.
- `5` — 20 points.
- `6` — 24 points.
- `8` — 32 points.
- `10` — 40 points.
- `12` — 48 points.

## Invalid combinations
- `accessibilityLabel` with the same name written next to it — MUST NOT be used together: the name would be read twice.

## Behavior
- Initials appear without a picture or when it fails to load.
- The initials do not grow with the system text, because the circle does not.
- `AvatarGroup` shows all it gets. Pass at most five and write the rest as text.

## Touch
- It is not pressed. Put it in an `Item` with `onPress`.

## Accessibility
- MUST have an `accessibilityLabel` when the name is not written next to it. Checked by: screen-reader check `scripts/a11y-check.mjs` and review (by hand).
- MUST be skipped without a label. Checked by: test `avatar.test.tsx`.

## Keyboard and system input
Takes no keyboard input: it is not focusable and has no action.

## Content
- `fallbackText`: one or two capital letters.

## Examples
### Correct
```tsx
<Avatar source={{ uri: user.photo }} fallbackText="JN" />
<AvatarGroup size={8} avatars={people} accessibilityLabel="Anna, Peter and 3 others" />
```
### Incorrect
```tsx
<Avatar src={user.photo} />                        // WHY: the prop is source, and fallbackText is missing
<Avatar fallbackText="Jana Nová" />                // WHY: only initials fit
```

## Agent rules
- MUST always have a `fallbackText`. Checked by: TypeScript.
- SHOULD use one size in one list. Checked by: review (by hand).

## Related
Not in this system: `AvatarImage`, `AvatarFallback`, `UserPicture`, `ProfilePicture`, `UserAvatar` — use `source` and `fallbackText` of `Avatar`.

Works with: `Item`, `TopBar`, `Empty`.
