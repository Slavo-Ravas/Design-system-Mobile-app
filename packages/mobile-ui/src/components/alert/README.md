# Alert

A message that stays in the page.

**Use it for** results, warnings and errors that concern the whole screen or a section.
**Do not use it for** an error of one field (`errorText` of Field) or a decision (Bottom Sheet).

```tsx
<Alert variant="error" title="Payment failed" description="Check the card and try again." />
<Alert title="Email archived" buttonText="Undo" onButtonPress={undo} />
```

## Good to know
- Each variant has an icon. Pass another one in `icon`, or `icon={false}`.
- TalkBack reads a new Alert by itself. On iOS call `AccessibilityInfo.announceForAccessibility` if it appears after an action.
- Text on `success`, `warning` and `info` has low contrast, as in Figma.
