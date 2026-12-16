# Empty

What a screen shows when there is nothing to show.

**Use it for** empty lists, no search results.
**Do not use it for** errors (Alert) or loading (Skeleton).

```tsx
<Empty icon={FolderOpen} title="No projects yet" description="Create the first one.">
  <Button buttonText="Create project" onPress={create} />
</Empty>
```

Say why it is empty and offer one next step.
