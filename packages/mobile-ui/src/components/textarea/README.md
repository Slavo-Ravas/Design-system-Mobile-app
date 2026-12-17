---
name: Textarea
import: "import { Textarea } from '@vacuumlabs/mobile-ui'"
group: Forms
figma-node: "183:74"
aliases: multiline input, message, note, comment
spec-version: 3
---

# Textarea

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
Text of more than one line, such as a note or a message.

## When to use
- Notes, comments, messages, reasons.

## When NOT to use
- One line → `Input`.

## Anatomy
`[topAddon]`, the text, `[bottomAddon]`. Addons are rows with an icon, a text or small buttons.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `disabled` | `boolean` | none | State=disabled | |
| `error` | `boolean` | none | State=error | Only the look. Inside a `Field` it is set by `errorText` |
| `ref` | `Ref<InputRef>` | none | none | |
| `topAddon` | `ReactNode` | none | Addon (block-start) | A row above the text |
| `bottomAddon` | `ReactNode` | none | Addon (block-end) | A row under the text, for example a counter or Send |
| `className` | `string` | none | none | Position in the layout only |

It also takes the props of `TextInput`, such as `value`, `onChangeText` and `maxLength`.

Allowed values of Figma State: default, filled, active, disabled, error.

| Figma value | In code |
|---|---|
| `default` | No prop. |
| `filled` | A `value`. |
| `active` | No prop, the code handles it while typing. |
| `disabled` | The `disabled` prop. |
| `error` | `errorText` of the `Field` around it. |

Allowed values of Figma Type: textarea.

| Figma value | In code |
|---|---|
| `textarea` | The version with addons: `topAddon`, `bottomAddon`. |

Do NOT use: `resize`, `autoResize`, `leftAddon`, `rightAddon` — they don't exist.

## Invalid combinations
- `disabled` with `error` — MUST NOT be used together: people cannot fix a field they cannot change. Checked by: manual (review by hand).

## Behavior
- It grows with the text. Limit it with `className="max-h-40"`, then it scrolls inside.
- Return makes a new line. It does not send the form.

## Touch
- A press anywhere in the box starts typing, except on a button in an addon.

## Accessibility
- MUST have a `Field` with a `label` around it, or its own `accessibilityLabel`. Checked by: assisted (screen-reader check `scripts/a11y-check.mjs`, then review by hand).

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Typing (on-screen keyboard) | Edits the value. The screen picks the keyboard with `keyboardType` or `inputMode` (`email-address`, `numeric`, `phone-pad`) and autofill with `textContentType` and `autoComplete`. |
| Return (on-screen keyboard) | Adds a new line. It does not submit; the screen has a button for that. |
| Tap on the field or its label area | Focuses the input and opens the keyboard. |
| Inside a `BottomSheet` | The sheet rises above the keyboard and returns when the keyboard closes. |

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.field` | `text-field` | Background inside form controls and the outline Button. |

## Content
- The placeholder is an example of a good answer. A limit of length belongs in `description`.

## Examples
### Correct
```tsx
<Field label="Note" description="At most 200 characters.">
  <Textarea value={note} onChangeText={setNote} maxLength={200} className="max-h-40" />
</Field>
```
### Incorrect
```tsx
<Input multiline />                  // WHY: Input is always one line
<Textarea placeholder="Note" />      // WHY: no Field, so it has no name once people start typing
```

## Agent rules
- MUST stay visible above the keyboard, in a screen that scrolls. Checked by: manual (review by hand).
- SHOULD set `max-h-40` or similar, so a long text does not push the button away. Checked by: manual (review by hand).

## Related
Use instead:
- Use Input instead when the answer is a few words.

Not in this system: `TextArea`, `MultilineInput`, `RichTextEditor`, `TextAreaField`, `CommentInput` — use `Textarea`.

Works with: `Field`, `InputAddonButton`.
