# Skeleton

Gray shapes where content will appear.

**Use it for** the first loading of a screen whose layout is known.
**Do not use it for** loading after an action (Button `loading`) or short waits under a second.

```tsx
{isLoading ? <Skeleton variant="card" /> : <Article />}
<SkeletonBlock className="h-12 w-full rounded-lg" />
```

With reduced motion it does not pulse. Screen readers hear one "Loading", not every shape. Build your own from `SkeletonBlock` in the shape of the content.
