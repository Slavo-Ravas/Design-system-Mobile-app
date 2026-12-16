# MobileUIProvider

Wrap the whole app in it once, above navigation. Bottom Sheet and Select do not open without it.

```tsx
<MobileUIProvider>
  <Stack screenOptions={{ headerShown: false }} />
</MobileUIProvider>
```

It sets up gestures and the place where sheets are drawn. While a sheet is open it hides the rest of the app from screen readers.
