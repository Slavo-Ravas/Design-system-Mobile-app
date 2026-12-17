---
name: Button
import: "import { Button } from '@vacuumlabs/mobile-ui'"
group: Actions
figma-node: "37:931"
aliases: action button, CTA, submit button, icon button
spec-version: 2
---

# Button

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
Starts an action: save, send, confirm, or move to the next step.

## When to use
- The main action of a screen, usually at its bottom.
- A second action next to the main one, such as Cancel.
- A quiet action in a toolbar, a card or a list row.

## When NOT to use
- Turning a setting on or off → `Switch`.
- Choosing one of a few options → `RadioButton`.
- Moving between the main sections of the app → `BottomNavigation`.
- A whole row that leads somewhere → `ActionItem`.
- A filter above a list → `Chip`.

## Anatomy
Text button: `[leftIcon or spinner] buttonText [rightIcon]`. Icon button: only `leftIcon`, or the spinner.

## Variants & props
Variants: default, secondary, destructive, outline, ghost, link.
Sizes: large, medium, small.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `buttonText` | `string` | required | Button Text | Not for `version="icon"` |
| `variant` | `'default' \| 'secondary' \| 'destructive' \| 'outline' \| 'ghost' \| 'link'` | `'default'` | Variant | |
| `size` | `'large' \| 'medium' \| 'small'` | `'large'` | Size | |
| `version` | `'text' \| 'icon'` | `'text'` | Version | |
| `leftIcon` | `LucideIcon` | none | Show Left Icon + Left Icon | Pass the component, not an element. Required for `version="icon"` |
| `rightIcon` | `LucideIcon` | none | Show Right Icon + Right Icon | Text button only |
| `loading` | `boolean` | `false` | State=loading | The spinner replaces `leftIcon`, presses are ignored |
| `disabled` | `boolean` | `false` | State=disabled | |
| `accessibilityLabel` | `string` | the text | none | Required for `version="icon"` |
| `maxFontSizeMultiplier` | `number` | no limit | none | Only for bars with a fixed width |
| `className` | `string` | none | none | Position in the layout only |

It also takes the props of `Pressable`, such as `onPress` and `accessibilityHint`.

Allowed values of variant: default, secondary, destructive, outline, ghost, link.
- `default` — the main action, filled with the primary color.
- `secondary` — a less important action next to the main one.
- `destructive` — deleting and other changes that are hard to undo.
- `outline` — an alternative with a border, such as Cancel or "Continue with Google".
- `ghost` — a quiet action without a background, in toolbars and lists.
- `link` — an action that looks like a link, inside or under text.

Allowed values of size: large, medium, small.
- `large` — text button 56 high, icon button 40. The main action at the bottom of a screen.
- `medium` — text button 48 high, icon button 36. Inside cards and forms.
- `small` — 32 high. Dense places such as list rows.

Allowed values of version: text, icon.
- `text` — a button with visible text.
- `icon` — a square button with only an icon.

Allowed values of Figma Version: text-button, ico-button.
- `text-button` — `version="text"`, the default.
- `ico-button` — `version="icon"`.

Allowed values of Figma State: default, pressed, disabled, loading.
- `default` — no prop.
- `pressed` — no prop, the code handles it.
- `disabled` — the `disabled` prop.
- `loading` — the `loading` prop.

Do NOT use: `children`, `title`, `icon`, `asChild`, `"primary"`, `"danger"`, `"sm"`, `"lg"` — they don't exist.

## Invalid combinations
- `version="icon"` with `buttonText` or `rightIcon` — MUST NOT be used together: an icon button holds one icon.
- `version="icon"` with `variant="link"` — MUST NOT be used together: nothing would show that it is a link. Use `ghost`.

## Behavior
- It is as wide as its parent allows. In a column it stretches; put it in a row or an `items-center` view to keep it as wide as its text.
- `loading` keeps the text. The spinner takes the place of `leftIcon`; without one it is added before the text.
- Pressed and focused looks are built in. iOS and Android look the same.
- Heights are minimums. With large system text the button grows.

## Touch
- Buttons that look smaller than 48 get a larger touch area.
- Keep 16 points between two small buttons, so the areas do not overlap.
- Android cuts the touch area off at the edge of the parent view. Leave space there.

## Accessibility
- MUST give an icon button an `accessibilityLabel` that says what it does, such as "Delete". Checked by: TypeScript.
- MUST NOT turn off font scaling or give the button a fixed height. Checked by: review (by hand).
- SHOULD add an `accessibilityHint` only when the text alone does not explain the result. Checked by: review (by hand).
- VoiceOver and TalkBack read the text, "button", and whether it is disabled or busy.

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Double tap (VoiceOver, TalkBack) | Calls `onPress`. Nothing while `disabled` or `loading`. |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and presses it. The component adds no keys of its own. |

## Content
- One to three words, a verb first, sentence case: "Save changes", "Send for approval". Not "OK" or "Yes".

## Examples
### Correct
```tsx
<Button buttonText="Save changes" loading={isSaving} onPress={save} />
<Button buttonText="Send" variant="outline" size="medium" leftIcon={Send} onPress={send} />
<Button version="icon" variant="ghost" leftIcon={Trash2} accessibilityLabel="Delete" onPress={remove} />
```
### Incorrect
```tsx
<Pressable className="bg-primary p-4"><Text>Save</Text></Pressable>  // WHY: a hand-made button has no states, role or touch area
<Button variant="primary">Save</Button>                              // WHY: there is no "primary" and no children; use buttonText
<Button buttonText="Save" leftIcon={<Check />} />                    // WHY: leftIcon takes the component: leftIcon={Check}
<Button buttonText="Save" disabled={!isValid} />                     // WHY: a gray button does not say what is missing
```

## Agent rules
- MUST use `Button` for every action, never `Pressable` with `Text`. Checked by: review (by hand).
- SHOULD have one `variant="default"` on a screen. The others are `outline`, `secondary` or `ghost`. Checked by: review (by hand).
- MUST set `loading` while the action runs, so it cannot be sent twice. Checked by: review (by hand).
- SHOULD keep the submit button of a form enabled and show the errors after it is pressed. Checked by: review (by hand).
- SHOULD offer Undo in a `toast()` after deleting. If it cannot be undone, ask first with the system dialog, `Alert.alert` from React Native. Checked by: review (by hand).
- MUST NOT change colors, height or rounding through `className`. Checked by: review (by hand).

## Related
Use instead:
- Use FloatingButton instead when the main action stays above content that scrolls, such as adding to a list.
- Use ButtonGroup instead when two to four short actions of equal weight form one unit.
- Use Toggle instead when the button stays pressed, such as Bold.

Not in this system: `IconButton`, `LinkButton`, `PrimaryButton`, `TextButton`, `GhostButton`, `IconOnlyButton` — use `Button` with `version` or `variant`.

Works with: `BottomSheetFooter`, `Card`, `Empty`.
