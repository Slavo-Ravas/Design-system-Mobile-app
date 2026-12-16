# ButtonGroup

Short related actions joined together. `InputButtonGroup` joins a button with an input.

**Use it for** two to four actions of the same importance.
**Do not use it for** choosing a value (ToggleGroup), switching content (Tabs) or the main action of a screen (Button).

```tsx
<ButtonGroup
  buttons={[
    { buttonText: 'Reply', onPress: reply },
    { icon: Plus, accessibilityLabel: 'More', onPress: more },
  ]}
/>
```

**This is rather a web pattern.** On a phone it takes a whole row fast. Think first about one Button and the rest in a BottomSheet.

Every button is 48 high. With long texts use `orientation="vertical"`.
