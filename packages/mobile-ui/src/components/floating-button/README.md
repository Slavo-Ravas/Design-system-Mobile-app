# FloatingButton

The main action of a screen, floating above the content.

**Use it for** creating something new from a list. One per screen.
**Do not use it for** saving a form (Button at the bottom) or several actions.

```tsx
<View className="absolute right-4 bottom-4">
  <FloatingButton leftIcon={Plus} accessibilityLabel="New message" onPress={create} />
</View>
```

The screen places it. Leave space under the list so it does not cover the last row. iOS apps use it less often than Android ones.
