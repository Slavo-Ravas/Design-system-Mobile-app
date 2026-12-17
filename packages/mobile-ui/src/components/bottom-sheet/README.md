---
name: BottomSheet
import: "import { BottomSheet, BottomSheetFooter } from '@vacuumlabs/mobile-ui'"
group: Feedback
figma-node: "244:2831"
aliases: sheet, drawer, modal, dialog, action sheet, slide-up panel
spec-version: 1
---

# BottomSheet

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
- `default` — as tall as its content, then it scrolls.
- `fullScreen` — full height.
- `expandable` — opens on half of the screen, can be dragged to full height.

Allowed values of Figma Variant: Default, Full Screen, Expandable Default, Expandable Expanded.
- `Default` — `variant="default"`.
- `Full Screen` — `variant="fullScreen"`.
- `Expandable Default` — `variant="expandable"`, as it opens.
- `Expandable Expanded` — `variant="expandable"`, after it was dragged up.

`BottomSheetFooter`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Orientation | |
| `children` | `ReactNode` | required | none | One or two large Buttons, the main one last |

Allowed values of orientation: horizontal, vertical.
- `horizontal` — buttons next to each other, equally wide.
- `vertical` — buttons under each other, for long texts.

Do NOT use: `isOpen`, `visible`, `onClose`, `snapPoints`, `description`, `trigger` — they don't exist.

## Invalid combinations
- `showDragger={false}` without `title` — MUST NOT be used together: nothing visible shows how to close the sheet.
- A vertical `ScrollView` or `FlatList` inside — MUST NOT be used together: the content of the sheet already scrolls.

## Behavior
- It closes by dragging, tapping outside, the close button and Back on Android. All of them call `onOpenChange(false)`.
- It stays open over a screen you navigate to. Close it first.
- React context from the screen does not reach the content. Pass values as props.
- With an input inside, it moves above the keyboard and returns when the keyboard closes.
- It needs `MobileUIProvider` around the app.

## Touch
- The sheet follows the finger. Do not put a vertical slider or another vertical gesture inside.

## Accessibility
- MUST have a `title`, or another visible way to close it. Checked by: review (by hand).
- MUST translate `closeLabel` in an app that is not in English. Checked by: review (by hand).
- VoiceOver closes it with the two-finger scrub, Android with Back.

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
- MUST use `BottomSheet` for a panel over the screen, never `Modal` or `@gorhom/bottom-sheet` directly. Checked by: review (by hand).
- MUST keep it mounted and change `open`. Checked by: review (by hand).
- MUST set `open` to `false` before navigating away. Checked by: review (by hand).
- SHOULD have at most two buttons in the footer, the main one last.
- SHOULD NOT open a sheet from a sheet. `Select`, `Combobox`, `DatePicker` and `TimePicker` inside are fine.

## Related
Use instead:
- Use Select instead when people choose one value for a form.
- Use Alert instead when there is only a message.

Not in this system: `Dialog`, `AlertDialog`, `Modal`, `Sheet`, `Drawer`, `ActionSheet`, `Popover` — use `BottomSheet`, or the system dialog for a confirmation.

Works with: `Button`, `Field`, `ActionItem`.
