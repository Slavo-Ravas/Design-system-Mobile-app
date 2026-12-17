---
name: FloatingButton
import: "import { FloatingButton } from '@vacuumlabs/mobile-ui'"
group: Actions
figma-node: "20937:20966"
aliases: FAB, floating action button, compose button, add button
spec-version: 2
---

# FloatingButton

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
The one most important action of a screen, always within reach above the content.

## When to use
- Creating something new above a long list, such as a new message or expense.

## When NOT to use
- Finishing a form → `Button` at the bottom of the screen.
- An action about one row → `Button` in the row.
- A destructive action → `Button` with `variant="destructive"`.
- Moving between sections → `BottomNavigation`.

## Anatomy
With a label: `[leftIcon] buttonText [rightIcon]`. Without: one icon in a circle.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `onPress` | `() => void` | required | none | |
| `disabled` | `boolean` | `false` | State=disabled | |
| `buttonText` | `string` | none | Button Text | Leave out for an icon alone |
| `leftIcon` | `LucideIcon` | none | Show Left Icon + Left Icon | Pass the component, not an element. Required without `buttonText` |
| `rightIcon` | `LucideIcon` | none | Show Right Icon + Right Icon | Only with `buttonText` |
| `accessibilityLabel` | `string` | none | none | Required without `buttonText` |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of Figma Variant: with-label, icon.
- `with-label` — `buttonText`.
- `icon` — `leftIcon` and `accessibilityLabel`, no `buttonText`.

Allowed values of Figma State: default, pressed, disabled.
- `default` — no prop.
- `pressed` — no prop, the code handles it.
- `disabled` — the `disabled` prop.

Do NOT use: `icon`, `position`, `loading`, `size`, `variant` — they don't exist.

## Invalid combinations
- Two floating buttons on one screen — MUST NOT be used together: then neither is the most important action.
- A floating button with a fixed `Button` at the bottom — MUST NOT be used together: they cover each other.

## Behavior
- It does not place itself. The screen does it with `className="absolute right-4 bottom-4"`, above the bottom navigation.
- It covers what is under it. Give the list enough space at its end, so the last row can be scrolled above it.

## Touch
- The icon alone is 56 × 56, with a label it is at least 48 high.

## Accessibility
- MUST give a button without text an `accessibilityLabel`, such as "New expense". Checked by: TypeScript.
- SHOULD come after the content in the code, so it does not interrupt the reading order. Checked by: review (by hand).

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Double tap (VoiceOver, TalkBack) | Calls `onPress`. |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and presses it. The component adds no keys of its own. |

## Content
- One or two words, a verb or "New" with a noun: "New expense".

## Examples
### Correct
```tsx
<FloatingButton leftIcon={Plus} accessibilityLabel="New expense" onPress={create} className="absolute right-4 bottom-4" />
<FloatingButton leftIcon={PenLine} buttonText="Write" onPress={write} className="absolute right-4 bottom-4" />
```
### Incorrect
```tsx
<FloatingButton leftIcon={Trash2} accessibilityLabel="Delete all" onPress={removeAll} />  // WHY: easy to press by mistake, use a destructive Button
<FloatingButton icon={Plus} onPress={create} />                                           // WHY: the prop is leftIcon, and the name is missing
```

## Agent rules
- MUST have at most one on a screen. Checked by: review (by hand).
- MUST leave space under the last row of the content for it. Checked by: review (by hand).
- SHOULD NOT be on a screen with a form. Checked by: review (by hand).

## Related
Use instead:
- Use Button instead when the action finishes the screen or belongs to a part of it.

Not in this system: `FAB`, `FloatingActionButton`, `SpeedDial` — use `FloatingButton`, more choices go in a `BottomSheet`.
