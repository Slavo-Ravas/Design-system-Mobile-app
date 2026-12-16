# AspectRatio

Keeps the shape of a picture or video while its width changes.

**Use it for** photos, videos and maps.
**Do not use it for** text, which needs to grow with the system text size.

```tsx
<AspectRatio ratio="16:9">
  <Image source={photo} className="size-full" />
</AspectRatio>
```

The ratios are the ones in Figma. The space is reserved before the picture loads, so nothing jumps.
