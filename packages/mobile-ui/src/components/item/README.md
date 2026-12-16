# Item

A row with a picture, text and actions. `ActionItem` is the simple row that leads somewhere. `ItemGroup` and `ActionItemGroup` join them.

**Use it for** settings, menus, short lists.
**Do not use it for** long lists rendered at once (use FlashList with Item in the app) or a form.

```tsx
<ActionItemGroup>
  <ActionItem icon={User} title="Profile" onPress={openProfile} />
  <ActionItem icon={Settings} title="Settings" onPress={openSettings} />
</ActionItemGroup>

<Item title="Report.pdf" description="2 MB" media={<ItemMedia icon={File} boxed />} actions={<Button size="small" buttonText="Open" />} />
```

Give an Item either `onPress` or `actions`, not both: a button inside a button cannot be reached with a screen reader.
