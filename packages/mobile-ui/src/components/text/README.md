# Text

All text in the app. It loads the right Geist file for each weight.

**Use** `variant` to pick the role: `h1` to `h4`, `lead`, `large`, `p` (default), `small`, `muted`.
**Do not use** `Text` from `react-native`, or `fontWeight` and `font-bold`. Geist has one file per weight, so use `font-sans`, `font-sans-medium`, `font-sans-semibold` or `font-sans-bold`.

```tsx
<Text variant="h2">Account</Text>
<Text variant="muted">Last updated today</Text>
```

Headings are announced as headings. Text grows with the system text size; do not turn that off.
