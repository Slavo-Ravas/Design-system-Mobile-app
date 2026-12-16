# Toast

A short message that disappears by itself.

**Use it for** confirming what just happened: Saved, Sent, Deleted with Undo.
**Do not use it for** errors people must act on (Alert) or of one field (`errorText`).

```tsx
toast({ title: 'Message deleted', action: { label: 'Undo', onPress: restore } });
const id = toast({ type: 'loading', title: 'Uploading' });
toast.dismiss(id);
```

It works anywhere under `MobileUIProvider`, also outside components. One is visible at a time, the next replaces it. It stays 4 seconds, 8 with an action, `loading` until you dismiss or replace it. Swipe up to hide it. Screen readers announce it. Figma calls it Sonner.
