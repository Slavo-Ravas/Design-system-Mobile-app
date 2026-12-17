---
name: BottomSheet
import: "import { BottomSheet, BottomSheetFooter } from '@vacuumlabs/mobile-ui'"
group: Feedback
figma-node: "244:2831"
aliases: sheet, drawer, modal, dialog, action sheet, slide-up panel
spec-version: 3
---

# BottomSheet

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
A panel that slides up over the screen for a short task or a choice that belongs to that screen.

## When to use
- Filters, a form with a few fields, details of one thing.
- A short menu of actions, made of `ActionItem` rows.

## When NOT to use
- Choosing a value in a form → `Select`, `Combobox`, `DatePicker` or `TimePicker`. They open their own sheet.
- A message without a choice → `Alert` on the screen.
- Confirming what just happened → `toast()`.
- A long form or several steps → a normal screen.

## Anatomy
Dragger, header with `title` and a close button, content that scrolls, `footer` that stays at the bottom.

## Variants & props
Variants: default, fullScreen, expandable.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `open` | `boolean` | required | none | The screen holds the state |
| `onOpenChange` | `(open: boolean) => void` | required | none | Called with `false` when people close it |
| `title` | `string` | none | Show Header | Adds the header with a close button |
| `variant` | `'default' \| 'fullScreen' \| 'expandable'` | `'default'` | Variant | |
| `footer` | `ReactNode` | none | Show Footer | Use `BottomSheetFooter` |
| `showDragger` | `boolean` | `true` | Show Dragger | |
| `closeLabel` | `string` | `'Close'` | none | Read by screen readers. Translate it |
| `children` | `ReactNode` | required | none | The content |
| `className` | `string` | none | none | Padding and gaps of the content |

Allowed values of variant: default, fullScreen, expandable.

| Value | Meaning | Figma value |
|---|---|---|
| `default` | As tall as its content, then it scrolls. | `default` |
| `fullScreen` | Full height. | `full-screen` |
| `expandable` | Opens on half of the screen, can be dragged to full height. | `expandable-default`, `expandable-expanded` |

`BottomSheetFooter`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Orientation | |
| `children` | `ReactNode` | required | none | One or two large Buttons, the main one last |

Allowed values of orientation: horizontal, vertical.

| Value | Meaning |
|---|---|
| `horizontal` | Buttons next to each other, equally wide. |
| `vertical` | Buttons under each other, for long texts. |

Do NOT use: `isOpen`, `visible`, `onClose`, `snapPoints`, `description`, `trigger` — they don't exist.

## Invalid combinations
- `showDragger={false}` without `title` — MUST NOT be used together: nothing visible shows how to close the sheet. Checked by: manual (review by hand).
- A vertical `ScrollView` or `FlatList` inside — MUST NOT be used together: the content of the sheet already scrolls. Checked by: manual (review by hand).

## Behavior
- It closes by dragging, tapping outside, the close button and Back on Android. All of them call `onOpenChange(false)`.
- It stays open over a screen you navigate to. Close it first.
- React context from the screen does not reach the content. Pass values as props.
- With an input inside, it moves above the keyboard and returns when the keyboard closes.
- It needs `MobileUIProvider` around the app.

## Touch
- The sheet follows the finger. Do not put a vertical slider or another vertical gesture inside.

## Accessibility
- MUST have a `title`, or another visible way to close it. Checked by: manual (review by hand).
- MUST translate `closeLabel` in an app that is not in English. Checked by: manual (review by hand).
- VoiceOver closes it with the two-finger scrub, Android with Back.

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Android Back | Closes the sheet (`onOpenChange(false)`) and does not leave the screen. |
| VoiceOver escape (two-finger Z) | Closes the sheet. |
| Drag down, tap outside | Close the sheet. Without `title` screen readers reach the area outside as a close button (`closeLabel`). |
| Double tap (VoiceOver, TalkBack) | On the close button (with `title`): closes the sheet. |
| On-screen keyboard | A field inside keeps above it; the sheet returns when the keyboard closes. |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and presses what is inside. The component adds no keys of its own. |

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.background` | `bg-background` | Canvas of a screen and of the bars, sheets and tables that sit on it. |
| `color.muted` | `bg-muted` | Quiet areas that are not the action: track of Tabs and Slider, background of images, avatars and icons, table footer, active tab in Bottom Navigation. |
| `color.overlay` | `bg-overlay` | Dimming behind an open Bottom Sheet. |

## Content
- The title names the task in one to three words: "Filter", "Add a note".
- The last button repeats it as a verb: "Apply", "Add note".

## Examples
### Correct
```tsx
<BottomSheet
  open={open}
  onOpenChange={setOpen}
  title="Filter"
  footer={
    <BottomSheetFooter>
      <Button variant="outline" buttonText="Cancel" onPress={close} />
      <Button buttonText="Apply" onPress={apply} />
    </BottomSheetFooter>
  }
>
  <Field label="Name">
    <Input value={name} onChangeText={setName} />
  </Field>
</BottomSheet>
```
### Incorrect
```tsx
{open && <BottomSheet open onOpenChange={setOpen}>…</BottomSheet>}   // WHY: it disappears without sliding away; keep it mounted and change open
<BottomSheet isOpen={open} onClose={close}>…</BottomSheet>           // WHY: the props are open and onOpenChange
<Modal visible={open}>…</Modal>                                      // WHY: a native modal covers toasts and other sheets
```

## Agent rules
- MUST use `BottomSheet` for a panel over the screen, never `Modal` or `@gorhom/bottom-sheet` directly. Checked by: manual (review by hand).
- MUST keep it mounted and change `open`. Checked by: manual (review by hand).
- MUST set `open` to `false` before navigating away. Checked by: manual (review by hand).
- SHOULD have at most two buttons in the footer, the main one last. Checked by: manual (review by hand).
- SHOULD NOT open a sheet from a sheet. `Select`, `Combobox`, `DatePicker` and `TimePicker` inside are fine. Checked by: manual (review by hand).

## Related
Use instead:
- Use Select instead when people choose one value for a form.
- Use Alert instead when there is only a message.

Not in this system: `Dialog`, `AlertDialog`, `Modal`, `Sheet`, `Drawer`, `ActionSheet`, `Popover`, `BottomDrawer`, `SheetModal`, `BottomModal`, `ConfirmDialog` — use `BottomSheet`, or the system dialog for a confirmation.

Works with: `Button`, `Field`, `ActionItem`.
