# Tabs

Switching between parts of one screen.

**Use it for** two to four views of the same thing.
**Do not use it for** main parts of the app (BottomNavigation) or filters (Chip).

```tsx
<Tabs
  items={[{ value: 'all', label: 'All' }, { value: 'unread', label: 'Unread', badge: 3 }]}
  value={tab}
  onValueChange={setTab}
/>
{tab === 'all' ? <All /> : <Unread />}
```

The screen decides what is shown under the tabs. `default` shares the width equally, `underlined` scrolls sideways when there are more.
