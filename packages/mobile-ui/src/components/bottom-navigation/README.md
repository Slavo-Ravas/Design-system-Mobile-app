# BottomNavigation

Switches between the main sections of the app.

**Use it for** three to five sections that people switch between often.
**Do not use it for** actions (Button) or steps of a flow.

```tsx
<BottomNavigation
  value={tab}
  onValueChange={setTab}
  items={[
    { value: 'home', label: 'Home', icon: House },
    { value: 'profile', label: 'Profile', icon: User },
  ]}
/>
```

## Good to know
- It adds the space above the home indicator by itself.
- Keep labels to one short word. Long ones are cut. The text grows with the system setting up to 150 %.
- `showLabel={false}` hides the labels, screen readers still read them.
