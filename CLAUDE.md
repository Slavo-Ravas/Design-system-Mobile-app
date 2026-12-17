# VL Mobile Kit: instructions for agents

A React Native component library (`@vacuumlabs/mobile-ui`) and an iOS/Android app that uses it.
Figma is the source of truth for how things look (the file in `project.config.json` → `figmaFile`; use its key with the Figma tools), the code for how they behave. The owner is a designer, so explain choices in plain language. Decisions and progress live in `PLAN.md`.

## Working with the owner
The owner wants to use the terminal as little as possible. Run commands yourself. When something needs the owner, give click-by-click steps in an app (Xcode, Android Studio, a website) first. Offer a terminal command only when there is no other way, one at a time, and say what it does.

## When two sources disagree
- A document, spec or comment against the code: the code wins. Follow the code, fix the document and tell the owner.
- Figma against the code in looks: first look in `FIGMA-FIXES.md`. If the difference is listed, it is on purpose and the code stays. If not, tell the owner and ask. Do not change either one on your own.
- Never rewrite working code only to match a document.

## Where things are
| Path | What |
|---|---|
| `packages/mobile-ui/src` | Tokens and UI components only |
| `packages/mobile-ui/tokens/figma-variables.json` | Snapshot of the Figma variables. Never edit by hand |
| `packages/mobile-ui/docs/components.md` | Index of every component, generated from the specs. Find the component here, then read its spec |
| `packages/mobile-ui/docs/figma-components.json` | Snapshot of component names, variants and properties in Figma. Never edit by hand, refresh it with `scripts/figma-components.mjs` |
| `packages/mobile-ui/docs/figma-descriptions.json` | The component descriptions and documentation links that are in Figma, generated from the specs |
| `packages/mobile-ui/docs/tokens.md` | Every token and what it is for, generated. Pick a color, size, radius or shadow here |
| `packages/mobile-ui/tokens/tokens.json` | The same tokens for tools, in the W3C format. Generated |
| `packages/mobile-ui/tokens/token-purposes.json` | What each token is for, written by hand |
| `packages/mobile-ui/eslint` | Lint rules for apps that use the library |
| `packages/mobile-ui/tokens/MAPPING.md` | React Native Reusables variables ↔ our tokens |
| `apps/mobile` | Expo Router app, TanStack Query and Form, Zustand, Storybook config |
| `README.md` | For people: what this is and where to start |
| `NEW_PROJECT_GUIDE.md` | For designers: a new client project from this template, step by step, and what only a person does |
| `FIGMA-FIXES.md` | What to fix in Figma, and every difference between Figma and code |
| `docs/figma-changes.md` | Every change written into Figma, before and after |
| `project.config.json` | Which project this copy is: its name, Figma file, GitHub repository, app name and IDs, design rules. `node packages/mobile-ui/scripts/project.mjs` applies it |
| `docs/design-rules/default.md` | The design rules every new screen follows, with IDs such as `L-05`. A project may have its own in `project.md` (see `project.config.json`) |
| `docs/screen-recipes.md` | Six kinds of screen: what they are built from, their code and their frames on the Figma page `Templates` |
| `docs/figma-guidelines/` | Guideline files for the Figma agent. `components.md` is generated; a person uploads them (see its README) |
| `packages/mobile-ui/docs/figma-check-baseline.json` | What the Figma file already had when last checked, so `scripts/figma-check.mjs` reports only new problems. Generated |
| `.claude/skills/` | Skills: step-by-step work with Figma and screens (see Skills below) |
| `evals/` | Agent evals: six typical screen requests run with Claude Code and scored (see its README). Each run costs an agent session |

Navigation, data fetching and shared app state belong in the app, never in the library.

## Commands (run from the repository root)
| Command | Does |
|---|---|
| `npm install` | Install everything |
| `npm run ios` / `npm run android` | Build and open the development app. Expo Go is not used |
| `npm run storybook` | Component catalog, opened in the same development app |
| `npm run check` | Lint, types, tokens, specs and tests together. GitHub runs the same. Run it before every commit |
| `npm run build:docs` | Rebuilds `docs/components.md`, `docs/figma-descriptions.json` and `docs/figma-guidelines/components.md` after a spec changes |
| `npm run build:icons` | Rebuilds the icon sets from `packages/mobile-ui/assets/figma` |
| `npm run build:theme` | Rebuilds `src/theme.css`, `tokens/tokens.json` and `docs/tokens.md` from the Figma snapshot. Never edit those by hand |

Add packages with `npx expo install <name>` inside `apps/mobile`, so versions match Expo 58. Do not upgrade to the newest npm version on its own.

## Tokens
A new or changed token always starts in Figma. To bring it into the code, inside `packages/mobile-ui`:
1. Run `node scripts/figma-tokens.mjs script` and run the printed code with the Figma tool `use_figma`. It only reads.
2. If it returns `same: true`, the code has everything. Otherwise save the result to a file outside the repository and run `node scripts/figma-tokens.mjs merge <file>`. It lists what changed. If `unknownGroups` is not empty, decide about the new group in `scripts/figma-tokens.template.js` first.
3. Run `npm run build:theme`. For a new token it stops until you put it into `SAME_NAME`, `RENAMED` or `LEFT_OUT` in `scripts/build-theme.mjs` and describe its purpose in `token-purposes.json`.
4. Show the owner what changed before you commit it.

## Components
Each has a spec in its `README.md`. Read it before using the component.
| Group | Components |
|---|---|
| Actions | `Button`, `ButtonGroup`, `InputButtonGroup`, `FloatingButton`, `Chip`, `Toggle`, `ToggleGroup` |
| Forms | `Field`, `FieldSeparator`, `Input`, `InputAddonButton`, `InputCheck`, `InputComplex`, `InputOTP`, `Textarea`, `Select`, `Combobox`, `Checkbox`, `CheckboxGroup`, `RadioButton`, `RadioGroup`, `Switch`, `SwitchGroup`, `Slider`, `DatePicker`, `TimePicker`, `SearchInput` |
| Navigation | `TopBar`, `SearchBar`, `SearchTopBar`, `BottomNavigation`, `Tabs`, `Pagination` |
| Content | `Text`, `Icon`, `Card`, `Item`, `ItemMedia`, `ItemGroup`, `ActionItem`, `ActionItemGroup`, `Avatar`, `AvatarGroup`, `Badge`, `BadgeNumber`, `Accordion`, `Carousel`, `Calendar`, `TimePresets`, `Table`, `AspectRatio`, `ScrollArea`, `Divider`, `List`, `Blockquote`, `Code`, `InlineCode` |
| Feedback | `Alert`, `toast()`, `BottomSheet`, `Empty`, `Progress`, `Skeleton`, `Spinner` |
| Charts | `BarChart`, `LineChart`, `AreaChart`, `PieChart`, `RadarChart`, `RadialChart`, `ChartCard`, `ChartLegend`, `ChartTooltip` |
| Icon sets, own import paths | `Flag`, `PaymentIcon`, `CryptoIcon`, `BrandIcon`, `StoreBadge` (see `src/icon-sets/README.md`) |

Web patterns kept because they are in Figma: `Table`, `Pagination`, vertical `ScrollArea`, `Combobox`, `ButtonGroup`. Prefer a list, loading while scrolling, `Select` or one `Button`.

`MobileUIProvider` wraps the whole app once. `BottomSheet`, `Select`, `Combobox`, `DatePicker`, `TimePicker` and `toast()` need it.

| Choosing | Use |
|---|---|
| One of 2–4 options | `RadioButton` |
| One of 5 to 15 | `Select` |
| One or more of a long list | `Combobox` |
| Any number of options | `Checkbox` |
| A setting that applies at once | `Switch` |
| Error of one field | `errorText` of `Field` |
| Message for the whole screen | `Alert` |
| Confirming what just happened | `toast()` |
| Filter above a list | `Chip` |
| Parts of one screen | `Tabs` |
| Row that leads somewhere | `ActionItem` |
| First loading of a screen | `Skeleton` |
| Nothing to show | `Empty` |

`apps/mobile/src/app/compare/` has screens that show components the way their Figma pages do (`button`, `form`, `controls`, `display`, `navigation`, `sheet`, `content`, `actions`, `inputs`, `calendar`, `charts`, `icons`), for checking by eye. Open one with `?theme=light` or `?theme=dark`, scroll with `&y=800`.

`compare/measure` draws 147 specimens at their Figma size and sends real positions, sizes, colors and fonts to `apps/mobile/scripts/figma-compare`. After changing a component run `node apps/mobile/scripts/figma-compare/recv.mjs` in the background, then `bash apps/mobile/scripts/figma-compare/run.sh ios light` (also `android`, `dark`). Remaining differences must be listed in `FIGMA-FIXES.md`. Looking at screenshots is not enough. The Figma side is `figma-compare/figma.json`; after a change in Figma refresh it with `node apps/mobile/scripts/figma-compare/figma-read.mjs script <ids>` (run with `use_figma`) and `… save <file>`, which lists what changed.

## The sample app
A small tracker of company expenses. Everything is made up and kept in memory, there is no server and sign-in accepts any email and a password of 8 characters.
| Path in `apps/mobile/src` | What |
|---|---|
| `app/sign-in.tsx`, `app/(tabs)`, `app/expense`, `app/catalog` | Screens. `app/_layout.tsx` decides what is open to a signed-in person |
| `app/compare` | Checking screens. They stay outside the sign-in guard so the measuring works |
| `features/<name>` | Data, queries and stores of one feature |
| `lib/screen.tsx` | `Screen`: top bar, scrolling, keyboard and a fixed button at the bottom. Start a new screen with it |
| `lib/go-back.ts` | `goBack()` for every back button. It also works when the screen was opened from a link |
| `app.test.tsx` | Tests of whole flows |
| `a11y.test.tsx` | Every screen checked for VoiceOver and TalkBack (`lib/a11y-check.ts`). Add each new screen |

- Server data goes through TanStack Query, forms through TanStack Form, only settings through Zustand.
- Open a screen that has a form as a normal screen, not as a native modal. A native modal covers toasts and bottom sheets.
- The "No connection" switch in Settings makes every request fail, for checking error states.
- A list where new rows come to the top needs `maintainVisibleContentPosition={{ disabled: true }}`, otherwise FlashList hides them.

## Skills
Each is in `.claude/skills/<name>/SKILL.md`. Use the one that fits the request.
| Skill | When |
|---|---|
| `check-figma` | Before syncing: what in the designer's Figma changes would break the link to code. Reads only |
| `sync-from-figma` | Bring tokens, changed components and new components from Figma into the code |
| `add-component` | Build one new library component from Figma |
| `figma-to-screen` | Build app screens from Figma frames or a description |
| `screen-to-figma` | Draw app screens into Figma from library instances (needs a yes). `apps/mobile/scripts/screen-inventory.mjs` lists what a screen is built from |
| `ui-design-flow` | From a Jira ticket or brief to a prototype in five phases, with the designer approving each |
| `design-rules` | Check a screen against the rules, add or change a rule, a project's own rules |
| `review-sync` | One page on which the designer approves a sync (`scripts/sync-review.mjs`) |
| `new-project` | A new client project: copy of the repository and the Figma file, `project.config.json` |
| `pull-base-updates` | Bring the base template's updates into a project's copy |

## Building a screen
Start from the closest recipe in `docs/screen-recipes.md` and follow the design rules that apply (`docs/design-rules/default.md`, or `project.md` when `project.config.json` says so). When a request breaks a rule, follow the request and name the rule.
1. Look for a component in the library first. Do not restyle one to imitate another.
2. Import from `@vacuumlabs/mobile-ui`, not from deep paths. Only the large icon sets have their own: `/flags`, `/payment-icons`, `/crypto-icons`, `/brand-icons`, `/store-badges`.
3. Style with token classes such as `bg-background` and `text-muted-foreground`. The same class works in light and dark.
4. Lint stops hard-coded colors, made-up sizes, web elements, hover, `dark:` colors, font weights and React Native elements the library replaces. Fix the code, do not switch the rule off.
5. If something is missing, say so and propose it. Do not build a one-off copy in the app.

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
- Text in bars, tabs, pagination, calendar days and charts stops growing at 150 % (`BAR_TEXT_LIMIT`). Initials in `Avatar` do not grow. Nowhere else limits it.
- On Android a view that gets its background later can lose its rounding. If it does, give it a new `key` with the change, as the day in `Calendar` does.
- Never call `dismiss` on a sheet that was not open. It then refuses to open.
- A border takes space here but not in Figma, so padding next to a border is 1 less.
- Where Figma has line height 14 or 16 on one-line text, keep 20 and take the difference back with negative margins.
- Margins on `Icon` do nothing. Put it in a `View`.
- Geist has one font file per weight. Pick the weight through the library's `Text`, not through `fontWeight`.
- iOS and Android look the same. System behavior differs: back gesture, keyboard, dialogs, date pickers, haptics.

## Component specs
The `README.md` of a component is its spec: what agents and Figma are told about it. All have the same format, copy `button/README.md`. A folder with more components, such as `item`, has one spec with a table for each.
- Write what the code does, checked in the code. `npm run check:specs` compares props, values, examples and Figma variants and prints what differs.
- If a spec and the code disagree, the code is right. Fix the spec and say so.
- After a change raise `spec-version` and run `npm run build:docs`. The Figma descriptions then differ from Figma until they are written there (below).
- Variant values in Figma are lowercase, with `true`/`false` for yes and no. A Code Connect template reads them by exactly these names, and `check:specs` fails when one is missing in the snapshot.

## Writing to Figma
Only after an explicit yes from the owner, and inside `packages/mobile-ui`:
1. Save a named version with the Figma tool `save_file_version` first.
2. Descriptions: `node scripts/figma-docs.mjs script` prints the code for `use_figma`. Over 50 KB, send it in parts.
3. A renamed variant or property: change the Code Connect template and the spec in the same step, then run `node scripts/figma-components.mjs script`, run the printed code with `use_figma` (it only reads), save the result outside the repository and run `node scripts/figma-components.mjs save <file>`.
4. Read back what was written and compare it, then log it in `docs/figma-changes.md` with before and after.

Publishing Code Connect after a `*.figma.ts` changed: only the owner does it. When they ask, start
`bash packages/mobile-ui/scripts/figma-publish.sh` in the Terminal panel. It asks for their Figma token in a macOS
window (never in the terminal or the chat), runs a dry run, asks to confirm and publishes. You never see the token.

## Adding a component
1. Read it in Figma: variants, properties, tokens, light and dark.
2. Start from the `uniwind` version in React Native Reusables if one exists, then restyle it.
3. Create `packages/mobile-ui/src/components/<name>/` with the component, `.stories.tsx` (every variant and state), `.test.tsx`, `README.md` (the spec, see above) and `<name>.figma.ts` (Code Connect template file).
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
