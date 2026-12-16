# VL Mobile Kit: instructions for agents

A React Native component library (`@vacuumlabs/mobile-ui`) and an iOS/Android app that uses it.
Figma is the source of truth: file key `9mpQpAPVTVY6FsxGdLL8Yu`. The owner is a designer, so explain choices in plain language. Decisions and progress live in `PLAN.md`.

## Working with the owner
The owner wants to use the terminal as little as possible. Run commands yourself. When something needs the owner, give click-by-click steps in an app (Xcode, Android Studio, a website) first. Offer a terminal command only when there is no other way, one at a time, and say what it does.

## Where things are
| Path | What |
|---|---|
| `packages/mobile-ui/src` | Tokens and UI components only |
| `packages/mobile-ui/tokens/figma-variables.json` | Snapshot of the Figma variables. Never edit by hand |
| `packages/mobile-ui/tokens/MAPPING.md` | React Native Reusables variables ↔ our tokens |
| `apps/mobile` | Expo Router app, TanStack Query and Form, Zustand, Storybook config |
| `FIGMA-FIXES.md` | What to fix in Figma, and every difference between Figma and code |

Navigation, data fetching and shared app state belong in the app, never in the library.

## Commands (run from the repository root)
| Command | Does |
|---|---|
| `npm install` | Install everything |
| `npm run ios` / `npm run android` | Build and open the development app. Expo Go is not used |
| `npm run storybook` | Component catalog, opened in the same development app |
| `npm run check` | Lint, types and tests together. Run it before every commit |
| `npm run build:theme` | Rebuilds `src/theme.css` from the Figma snapshot. Never edit that file by hand |

Add packages with `npx expo install <name>` inside `apps/mobile`, so versions match Expo 58. Do not upgrade to the newest npm version on its own.

## Components
Each has a `README.md` with when to use it and when not.
`Alert`, `Badge`, `BottomNavigation`, `BottomSheet`, `Button`, `Card`, `Checkbox`, `Divider`, `Field`, `Icon`, `Input`, `RadioButton` (with `RadioGroup`), `Select`, `Spinner`, `Switch`, `Text`, `Textarea`, `TopBar`

`MobileUIProvider` wraps the whole app once. `BottomSheet` and `Select` need it.

| Choosing | Use |
|---|---|
| One of 2–4 options | `RadioButton` |
| One of 5 or more | `Select` |
| Any number of options | `Checkbox` |
| A setting that applies at once | `Switch` |
| Error of one field | `errorText` of `Field` |
| Message for the whole screen | `Alert` |

`apps/mobile/src/app/compare/` has screens that show components the way their Figma pages do (`button`, `form`, `controls`, `display`, `navigation`, `sheet`), for checking by eye. Open one with `?theme=light` or `?theme=dark`.

## Building a screen
1. Look for a component in the library first. Do not restyle one to imitate another.
2. Import from `@vacuumlabs/mobile-ui`, not from deep paths.
3. Style with token classes such as `bg-background` and `text-muted-foreground`. The same class works in light and dark.
4. If something is missing, say so and propose it. Do not build a one-off copy in the app.

## Rules for components
- No hard-coded colors, spacing, radius or type sizes.
- Figma property names become props in camelCase. A `Show X` switch plus `X` becomes one optional prop `x`.
- Pressed and Focused are handled in code. `disabled` and `loading` are props.
- Only React Native elements: `View`, `Text`, `Pressable`. No `div`, no hover.
- Touch area is at least 48 × 48. Inputs, selects and medium text buttons are visibly 48 high. Smaller elements keep their Figma size and get a larger `hitSlop`.
- Use minimum heights, never fixed ones, so large system text is not cut off. Never turn off font scaling.
- Every interactive element has a role, a name and its state for VoiceOver and TalkBack. Icon-only buttons require a label.
- Respect reduced motion.
- The `focus:` class does nothing on a `Pressable` in the app. Track focus with `onFocus` and `onBlur`, as Button does, and draw the ring from `focus-ring`.
- Anything that fades as a whole with `opacity-*` needs `needsOffscreenAlphaCompositing`. Without it Android fades the background and the text separately.
- Text that a screen reader hears but nobody sees (Back, Close) is a prop with an English default. The app translates it.
- Text in bars stops growing at 150 % (`BAR_TEXT_LIMIT`). Nowhere else limits it.
- Never call `dismiss` on a sheet that was not open. It then refuses to open.
- Geist has one font file per weight. Pick the weight through the library's `Text`, not through `fontWeight`.
- iOS and Android look the same. System behavior differs: back gesture, keyboard, dialogs, date pickers, haptics.

## Adding a component
1. Read it in Figma: variants, properties, tokens, light and dark.
2. Start from the `uniwind` version in React Native Reusables if one exists, then restyle it.
3. Create `packages/mobile-ui/src/components/<name>/` with the component, `.stories.tsx` (every variant and state), `.test.tsx`, `README.md` (when to use it, when not to) and `<name>.figma.ts` (Code Connect template file).
4. Export it from `src/index.ts` and record differences from Figma in `FIGMA-FIXES.md`.
5. Warn the owner if the component is a web pattern rather than a mobile one.

## Definition of done
Type checks, linting and tests pass, and the component was compared with Figma in light and dark on the iOS Simulator and an Android emulator. If one could not be checked, say so. Never claim it was.

## Known and accepted
- White text on `success`, `warning` and `info` is below the 4.5:1 contrast minimum. The owner chose to keep the Figma colors. Do not put small essential text on them.
- Pressed is 60 % opacity, Disabled and Loading are 50 %, as in Figma.

## Never
- Write to Figma, push to GitHub, publish Code Connect, start a cloud build or submit to a store without an explicit yes from the owner.
- Handle passwords, tokens or signing certificates. The owner does sign-ins and publishing.
