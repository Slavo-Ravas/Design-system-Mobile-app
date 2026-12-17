---
name: Item
import: "import { Item, ItemMedia, ItemGroup, ActionItem, ActionItemGroup } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: "18672:198607"
aliases: list item, row, cell, settings row, menu item
spec-version: 2
---

# Item

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
A row with a picture, text and actions. `ActionItem` is the simple row that leads somewhere. The groups join them.

## When to use
- `Item`: people, files, payments, settings with a switch.
- `ActionItem`: a menu or settings, where every row opens another screen.

## When NOT to use
- Comparing several columns → `Table`.
- Bullets in a text → `List`.
- An answer in a form → `RadioButton`, `Checkbox`.

## Anatomy
`Item`: `[media] title and description [actions]`. `ActionItem`: `[icon] title, arrow`.

## Variants & props
Variants: default, outline, muted.
Sizes: default, small.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `title` | `string` | none | Show Title + Title Text | |
| `description` | `string` | none | Show Description + Description Text | |
| `media` | `ReactNode` | none | Show Media | ItemMedia or an Avatar. |
| `actions` | `ReactNode` | none | Show Actions | Small Buttons, a Switch, a Badge or an Icon at the end. |
| `variant` | `'default' \| 'outline' \| 'muted'` | `'default'` | Variant | |
| `size` | `'default' \| 'small'` | `'default'` | Size | |
| `onPress` | `() => void` | none | none | Makes the whole row one button. Then do not put other buttons in `actions`. |
| `disabled` | `boolean` | `false` | none | |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of variant: default, outline, muted.
- `default` — no border, for rows in an `ItemGroup`.
- `outline` — with a border, for a row that stands alone.
- `muted` — on a light gray background.

Allowed values of size: default, small.
- `default` — 16 points of space around.
- `small` — 12 points above and below.

Do NOT use: `children`, `subtitle`, `left`, `right`, `leftIcon`, `"medium"` — they don't exist.

`ItemMedia`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `icon` | `LucideIcon` | none | Variant=icon | Give either `icon` or `image` |
| `boxed` | `boolean` | `true` | none | Puts the icon in a small box. `false` leaves it alone |
| `image` | `ImageSourcePropType` | none | Variant=image | 40 points large |

Allowed values of Figma Variant: icon, image, icon-simple, avatargroup, avatar.
- `icon` — `icon`.
- `image` — `image`.
- `icon-simple` — `icon` with `boxed={false}`.
- `avatargroup` — `AvatarGroup` right in `media`, without `ItemMedia`.
- `avatar` — `Avatar` right in `media`, without `ItemMedia`.

`ItemGroup`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `children` | `ReactNode` | required | none | Items |
| `showSeparators` | `boolean` | `true` | Show Separators | Lines between the rows |
| `className` | `string` | none | none | Position in the layout only |

`ActionItem`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `title` | `string` | required | none | |
| `onPress` | `() => void` | required | none | |
| `icon` | `LucideIcon` | none | none | |
| `disabled` | `boolean` | `false` | State=disabled | |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of Figma State: enabled, pressed, disabled.
- `enabled` — no prop.
- `pressed` — no prop, the code handles it.
- `disabled` — the `disabled` prop.

`ActionItemGroup`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `children` | `ReactNode` | required | none | ActionItems |
| `className` | `string` | none | none | Position in the layout only |

## Invalid combinations
- `onPress` with a button or switch in `actions` — MUST NOT be used together: a button inside a button cannot be reached with a screen reader.
- `ItemGroup` with `variant="outline"` — MUST NOT be used together: the borders and the lines would double.

## Behavior
- With `onPress` the whole row is one button, without it only text.
- The text wraps and the row grows.
- `ActionItem` has its arrow built in, `Item` has not.

## Touch
- `Item` is at least 48 high. `ActionItem` is 44 high with a touch area of 48. `ActionItemGroup` sets the space between them.

## Accessibility
- MUST be one button with `onPress`, and only text without it. Checked by: test `item.test.tsx`.
- MUST put information from `actions`, such as a Badge, in words too. Checked by: review (by hand).

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Double tap (VoiceOver, TalkBack) | Calls `onPress`. Nothing while `disabled`. |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and presses it. The component adds no keys of its own. |

`Item` without `onPress`, `ItemMedia` and `ItemGroup` take no input. The rows are for `Item` with `onPress` and for `ActionItem`.

## Content
- Title: what it is. Description: one line with what people compare, such as a date or a size.

## Examples
### Correct
```tsx
<ActionItemGroup>
  <ActionItem icon={User} title="Profile" onPress={openProfile} />
  <ActionItem icon={Settings} title="Settings" onPress={openSettings} />
</ActionItemGroup>
<Item title="Report.pdf" description="2 MB" media={<ItemMedia icon={File} />} actions={<Button size="small" variant="outline" buttonText="Open" onPress={open} />} />
```
### Incorrect
```tsx
<Item title="Anna" onPress={open} actions={<Button buttonText="Call" onPress={call} />} />  // WHY: a button inside a button
<ItemGroup>{hundreds.map(renderRow)}</ItemGroup>                                            // WHY: it draws all rows at once, use FlashList
```

## Agent rules
- MUST use FlashList in the app for long lists, with `Item` as the row. Checked by: review (by hand).
- MUST give an `Item` either `onPress` or `actions` that can be pressed. Checked by: review (by hand).
- SHOULD prefer `ActionItem` when every row only opens another screen. Checked by: review (by hand).

## Related
Use instead:
- Use Table instead when people compare more columns.
- Use Card instead when it is one thing with more content.

Not in this system: `ListItem`, `ListRow`, `Cell`, `MenuItem`, `ItemTitle`, `ItemContent`, `ListTile`, `RowItem`, `SettingsItem` — use `Item` or `ActionItem`.

Works with: `Avatar`, `Badge`, `Switch`, `Divider`.
