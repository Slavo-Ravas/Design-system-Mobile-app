# Button

Starts an action.

**Use it for** saving, sending, confirming, or moving to the next step.
**Do not use it for** switching a setting (Switch), choosing from options (Radio, Checkbox), or moving between main sections (Bottom Navigation).

| Variant | When |
|---|---|
| `default` | The main action. One per screen |
| `secondary` | A less important action next to the main one |
| `outline` | An alternative with equal weight, such as "Continue with Google" |
| `ghost` | Quiet actions in toolbars and lists |
| `link` | An action inside or under text. Not available as an icon button |
| `destructive` | Deleting or other changes that are hard to undo |

| Size | Text button | Icon button | Use |
|---|---|---|---|
| `large` (default) | 56 high | 40 | Main action at the bottom of a screen |
| `medium` | 48 high | 36 | Inside cards and forms |
| `small` | 32 high | 32 | Dense places such as list rows |

```tsx
<Button buttonText="Save" onPress={save} />
<Button buttonText="Send" variant="outline" size="medium" leftIcon={Send} loading={isSending} onPress={send} />
<Button version="icon" leftIcon={Trash2} accessibilityLabel="Delete" variant="destructive" onPress={remove} />
```

## Good to know
- The button takes the width its parent gives it. It stretches in a column; wrap it in a row or an `items-center` view to keep it as wide as its text.
- `loading` replaces the left icon with a spinner, keeps the text and blocks presses.
- Buttons smaller than 48 get a larger touch area. Keep 16 points between two small buttons so the areas do not overlap. Android cuts the area off at the edge of the parent view, so leave space there too.
- An icon button does not compile without `accessibilityLabel`.
