# TopBar

The title of the screen, the way back and one or two actions.

**Use it** at the top of every screen except full-screen images and onboarding.
**Do not use it for** moving between main sections (Bottom Navigation).

```tsx
<TopBar title="Detail" onBackPress={() => router.back()} backLabel="Back" scroll={scrolled} />
<TopBar title="Edit" actionText="Save" onActionPress={save} />
```

## Good to know
- It adds the space under the status bar by itself. Do not wrap it in a SafeAreaView.
- It does not know about navigation. The app decides what Back does, and turns off the native header.
- Set `scroll` to true once the content has moved. It adds a background and a line.
- A long title is shortened. Translate `backLabel`.
