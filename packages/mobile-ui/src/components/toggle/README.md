# Toggle

A button that stays pressed. `ToggleGroup` joins several.

**Use it for** Bold in an editor, a view of a map, day or week.
**Do not use it for** settings (Switch), forms (Checkbox) or filters (Chip).

```tsx
<Toggle icon={Bold} accessibilityLabel="Bold" pressed={bold} onPressedChange={setBold} />
<ToggleGroup
  accessibilityLabel="View"
  options={[{ value: 'day', toggleText: 'Day' }, { value: 'week', toggleText: 'Week' }]}
  value={view}
  onValueChange={setView}
/>
```

With `multiple` any number can be on, otherwise exactly one. `width="fill"` shares the whole row. State Pressed in Figma is the prop `pressed`.
