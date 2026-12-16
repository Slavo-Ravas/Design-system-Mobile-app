# Avatar

A person or a team in a small circle. `AvatarGroup` shows several, overlapping.

**Use it for** profiles, lists of people, comments.
**Do not use it for** logos of services (BrandIcon) or product pictures.

```tsx
<Avatar source={{ uri: user.photo }} fallbackText="JN" />
<AvatarGroup avatars={people} accessibilityLabel="5 members" />
```

Without a picture, or when it fails to load, the initials are shown. Give `accessibilityLabel` only when the name is not written next to it. The initials keep their size with large system text because the circle does not grow.
