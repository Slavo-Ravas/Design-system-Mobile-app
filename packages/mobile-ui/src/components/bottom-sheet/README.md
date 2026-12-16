# BottomSheet

A panel that slides up over the screen.

**Use it for** a short task or a choice that belongs to the current screen: filters, a small form, details.
**Do not use it for** a message without a choice (Alert), or a long flow with several steps (a screen).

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
  <Input accessibilityLabel="Name" />
</BottomSheet>
```

| Variant | Height |
|---|---|
| `default` | As tall as its content, then it scrolls |
| `expandable` | Half of the screen, can be dragged to full height |
| `fullScreen` | Full height |

## Good to know
- Wrap the app in `MobileUIProvider` once.
- It closes by dragging, tapping outside, the close button and Back on Android. All of them call `onOpenChange(false)`.
- Without a `title` there is no close button. Give people another visible way out.
- The sheet stays open over a screen you navigate to. Close it first.
- React context from the screen does not reach the content. Pass values as props.
- Translate `closeLabel`.
