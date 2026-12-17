# VL Mobile Kit: instructions for agents

A React Native component library (`@vacuumlabs/mobile-ui`) and an iOS/Android app that uses it. Figma is the source
of truth for **how things look**, the code for **how they behave**. The owner is a designer, so explain choices in
plain language. Decisions and progress live in `PLAN.md`.

**Whitelabel:** this repo and its Figma file are a template that is duplicated for each client project (the
designer's guide: `NEW_PROJECT_GUIDE.md`). Which Figma file, repo and app this copy belongs to is in
`project.config.json`; use its `figmaFile` for Figma work. Code Connect templates keep pointing at the base file and
are mapped to the project's file by `figma.config.json` (`node packages/mobile-ui/scripts/project.mjs` keeps it and
`apps/mobile/app.json` in step). Never rewrite the URLs in `*.figma.ts`. Base components copied into a project's Figma
file after duplication get new node IDs: `project.config.json` → `nodeOverrides` maps them (base ID → project ID).
Use the skills (below) instead of improvising.

**Working with the owner:** they want to use the terminal as little as possible. Run commands yourself. When
something needs the owner, give click-by-click steps in an app (Xcode, Android Studio, GitHub Desktop, a website)
first. Offer a terminal command only when there is no other way, one at a time, and say what it does.

**When two sources disagree:**
- A document, spec or comment against the code: the code wins. Follow the code, fix the document and tell the owner.
- Figma against the code in looks: first look in `FIGMA-FIXES.md`. If the difference is listed, it is on purpose and
  the code stays. If not, tell the owner and ask. Do not change either one on your own.
- Never rewrite working code only to match a document.

## Repo map
| Path | What |
|---|---|
| `packages/mobile-ui/src` | Tokens and UI components only |
| `packages/mobile-ui/docs/components.md` | **Index** of every component, generated from the specs. Find the component here, then read its spec |
| `packages/mobile-ui/src/components/<name>/README.md` | The component's spec |
| `packages/mobile-ui/docs/tokens.md` | Every token and what it is for, generated. Pick a color, size, radius or shadow here |
| `packages/mobile-ui/docs/figma-nodes.json` | Figma node ID of every component. Generated |
| `packages/mobile-ui/docs/figma-components.json` | Snapshot of component names, variants and properties in Figma. Never edit by hand, refresh it with `scripts/figma-components.mjs` |
| `packages/mobile-ui/docs/figma-fingerprints.json` | A fingerprint of every Code Connect component from when code last matched Figma (see Changing the library) |
| `packages/mobile-ui/docs/figma-descriptions.json` | The component descriptions and documentation links that are in Figma, generated from the specs |
| `packages/mobile-ui/docs/figma-check-baseline.json` | What the Figma file already had when last checked, so `scripts/figma-check.mjs` reports only new problems. Generated |
| `packages/mobile-ui/tokens/figma-variables.json` | Snapshot of the Figma variables. Never edit by hand |
| `packages/mobile-ui/tokens/tokens.json` | The same tokens for tools, in the W3C format. Generated |
| `packages/mobile-ui/tokens/token-purposes.json` | What each token is for, written by hand |
| `packages/mobile-ui/tokens/MAPPING.md` | React Native Reusables variables ↔ our tokens |
| `packages/mobile-ui/eslint` | Lint rules for apps that use the library |
| `apps/mobile` | Expo Router app: the sample app (whose screens are the coded templates), prototypes, compare screens, Storybook |
| `DESIGN_SYSTEM.md` | **Prototyping guide**: which component to pick, behaviour rules, screen recipes and where prototypes live. **Read it before building any screen** |
| `docs/design-rules/` | The **design rules** every new screen follows (IDs like `L-05`, recipes `R-01`…`R-06`): `default.md` (the base's) or `project.md` (the project's); `project.config.json` → `designRules.source` says which applies |
| `docs/templates.md` | The 6 screen templates: design checklist, status and the process (design in Figma → code in the app → derive the design rules) |
| `docs/research/<name>/` | Research and decisions of one assignment (`ui-design-flow`) |
| `scripts/` | Repo tools: `new-prototype.mjs`, `screen-inventory.mjs`, `a11y-check.mjs` |
| `README.md` | For people: what this is and where to start |
| `NEW_PROJECT_GUIDE.md` | For designers and PMs: from setting up a project (copy, restyle, sync) to a finished prototype and back to Figma |
| `FIGMA-FIXES.md` | What to fix in Figma, and every difference between Figma and code |
| `docs/figma-changes.md` | Log of every change written into Figma, before and after. Append to it whenever you change Figma |
| `docs/figma-guidelines/` | Guideline files for the Figma agent. `components.md` is generated; a person uploads them (see its README) |
| `project.config.json` | Which project this copy is: its name, Figma file, GitHub repository, app name and IDs, design rules |
| `evals/` | Agent evals: six typical screen requests run with Claude Code and scored (see its README). Each run costs an agent session |

**Skills** (`.claude/skills/<name>/SKILL.md`), the same set as the web library:
| Skill | When |
|---|---|
| `new-project` | A new client project: copy of the repository and the Figma file, `project.config.json` |
| `check-figma` | Before syncing: what in the designer's Figma changes would break the link to code. Reads only |
| `sync-from-figma` | Bring tokens, changed components and new components from Figma into the code |
| `review-sync` | One page on which the designer approves a sync (`scripts/sync-review.mjs`) |
| `pull-base-updates` | Bring the base template's updates into a project's copy |
| `design-rules` | Check a screen against the rules, add or change a rule, derive a project's own rules from its templates |
| `ui-design-flow` | From a Jira ticket or brief to a prototype in five phases, with the designer approving each |
| `figma-to-prototype` | Make Figma screens (or a description) clickable in the app; also codes the templates |
| `prototype-to-figma` | Redraw prototype screens in Figma from library instances (needs a yes) |

## Using the library in an app
- Import components from the package root: `import { Button, Field, Input } from '@vacuumlabs/mobile-ui'`, never from
  deep paths. Only the large icon sets have their own: `/flags`, `/payment-icons`, `/crypto-icons`, `/brand-icons`,
  `/store-badges` (`src/icon-sets/README.md`). Lucide icons come from `lucide-react-native` and are passed as
  components (`leftIcon={Plus}`); the Figma name `Icon / Plus` is the component name.
- `MobileUIProvider` wraps the whole app once. `BottomSheet`, `Select`, `Combobox`, `DatePicker`, `TimePicker` and
  `toast()` need it.
- Use an existing component before writing new markup. If nothing fits, compose existing ones, say so and propose it
  for the library. Do not build a one-off copy in the app.
- App stack: Expo Router (routes), **TanStack Query** (server data), **TanStack Form** (forms, rendered with `Field`),
  **Zustand** (settings only). Navigation, data fetching and shared app state belong in the app, never in the library.
- Add packages with `npx expo install <name>` inside `apps/mobile`, so versions match Expo 58. Do not upgrade to the
  newest npm version on its own.

Components by group (each has a spec, read it before using the component):
| Group | Components |
|---|---|
| Actions | `Button`, `ButtonGroup`, `InputButtonGroup`, `FloatingButton`, `Chip`, `Toggle`, `ToggleGroup` |
| Forms | `Field`, `FieldSeparator`, `Input`, `InputAddonButton`, `InputCheck`, `InputComplex`, `InputOTP`, `Textarea`, `Select`, `Combobox`, `Checkbox`, `CheckboxGroup`, `RadioButton`, `RadioGroup`, `Switch`, `SwitchGroup`, `Slider`, `DatePicker`, `TimePicker`, `SearchInput` |
| Navigation | `TopBar`, `SearchBar`, `SearchTopBar`, `BottomNavigation`, `Tabs`, `Pagination` |
| Content | `Text`, `Icon`, `Card`, `Item`, `ItemMedia`, `ItemGroup`, `ActionItem`, `ActionItemGroup`, `Avatar`, `AvatarGroup`, `Badge`, `BadgeNumber`, `Accordion`, `Carousel`, `Calendar`, `TimePresets`, `Table`, `AspectRatio`, `ScrollArea`, `Divider`, `List`, `Blockquote`, `Code`, `InlineCode` |
| Feedback | `Alert`, `toast()`, `BottomSheet`, `Empty`, `Progress`, `Skeleton`, `Spinner` |
| Charts | `BarChart`, `LineChart`, `AreaChart`, `PieChart`, `RadarChart`, `RadialChart`, `ChartCard`, `ChartLegend`, `ChartTooltip` |
| Icon sets, own import paths | `Flag`, `PaymentIcon`, `CryptoIcon`, `BrandIcon`, `StoreBadge` |

Web patterns kept because they are in Figma: `Table`, `Pagination`, vertical `ScrollArea`, `Combobox`, `ButtonGroup`.
Prefer a list, loading while scrolling, `Select` or one `Button`.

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

## Building prototypes
- Follow `DESIGN_SYSTEM.md`: pick components with its catalogue (§3) and its behaviour rules (§4), and the design
  rules that apply (§5, `docs/design-rules/`). Start from the closest recipe (`R-01`…`R-06`) and copy its screen.
  Every design that comes from Figma is checked against the design rules first: list each difference with its rule ID
  and let the designer decide (exception, rule change, or build it by the rule). A decision no rule covers: ask, don't
  guess. When a request breaks a rule, follow the request and name the rule.
- From an assignment (a Jira ticket or a written brief) to a prototype, with the designer approving each phase, use
  the **`ui-design-flow`** skill. From Figma screens (or a description), use **`figma-to-prototype`**. The other way,
  prototype screens → Figma frames built from library instances, use **`prototype-to-figma`**.
- Each prototype is a folder of screens in the one app, `apps/mobile/src/app/<name>/`, with its data and parts in
  `apps/mobile/src/features/<name>/` (`node scripts/new-prototype.mjs <name>`). `<name>` is the Jira ticket key and
  title in kebab-case (`orb-142-trip-report`), or a name derived from the assignment, the same for its git branch,
  research folder and Figma page. Each prototype is built on its own git branch of that name, created from `main`.
  Don't change the sample app's screens (the templates) or `packages/mobile-ui` while prototyping.
- Design loading, empty and error states for every list and form, not only the happy path, plus `?state=worst`
  (realistic worst-case data). Every state opens from the prototype's **All states** screen (`states.tsx`).
- Start a new screen with `Screen` from `lib/screen.tsx` (top bar, scrolling, keyboard, fixed bottom button) and use
  `goBack()` from `lib/go-back.ts` for every back button.
- Open a screen that has a form as a normal screen, not as a native modal. A native modal covers toasts and sheets.
- A list where new rows come to the top needs `maintainVisibleContentPosition={{ disabled: true }}`, otherwise
  FlashList hides them.
- Before finishing: `npm run check`, every screen added to `apps/mobile/src/a11y.test.tsx` (screen readers,
  `node scripts/a11y-check.mjs`), the app on the iOS Simulator and an Android emulator in light and dark and with
  large text, then the quality checks in the `figma-to-prototype` skill.
- Don't use general "make it look better" skills (`frontend-design`, `design-taste-frontend`, `bolder`, `colorize`,
  `overdrive`, `ui-ux-pro-max`…) on prototypes or the library: they change fonts, colours and spacing outside the
  theme. Review skills that only report (`break-ui`, `clarify`, `audit`) are fine.

The sample app is a small tracker of company expenses. Everything is made up and kept in memory, there is no server
and sign-in accepts any email and a password of 8 characters.
| Path in `apps/mobile/src` | What |
|---|---|
| `app/sign-in.tsx`, `app/(tabs)`, `app/expense` | The template screens (recipes R-01…R-06). `app/_layout.tsx` decides what is open to a signed-in person |
| `app/catalog` | The library catalog |
| `app/compare` | Checking screens. They stay outside the sign-in guard so the measuring works |
| `app/<prototype>` | Prototypes, outside the sign-in guard |
| `features/<name>` | Data, queries and stores of one feature or prototype |
| `lib/screen.tsx`, `lib/go-back.ts` | `Screen` and `goBack()` |
| `lib/prototype-tools.tsx` | A prototype's one button: a sheet with the variant switch and every state, drawn by its `_layout.tsx` |
| `app.test.tsx` | Tests of whole flows |
| `a11y.test.tsx` | Every screen checked for VoiceOver and TalkBack (`lib/a11y-check.ts`). Add each new screen |

The "No connection" switch in Settings makes every request fail, for checking error states.

## Styling rules
- Style with token classes such as `bg-background` and `text-muted-foreground` (`docs/tokens.md`). The same class
  works in light and dark.
- Never hard-coded colors, made-up sizes (`p-[13px]`), Tailwind palette colours, `dark:` colours, `fontWeight`,
  hover, or web elements (`div`). Only React Native elements and the library's: `View`, `Pressable` and the library's
  `Text`, `Input`… instead of the React Native ones it replaces.
- Lint (`mobile-ui/*` rules) stops all of the above in every app. Fix the code, do not switch the rule off.
- Don't restyle components through `className` (colours, heights, radius, paddings). `className` is for layout.
  Do not restyle one component to imitate another.
- Text always through the library's `Text` with a `variant`. Geist has one font file per weight; pick the weight
  through `Text`, not `fontWeight`.
- Use minimum heights, never fixed ones, so large system text is not cut off. Never turn off font scaling. Text in
  bars, tabs, pagination, calendar days and charts stops growing at 150 % (`BAR_TEXT_LIMIT`). Initials in `Avatar` do
  not grow. Nowhere else limits it.
- A border takes space here but not in Figma, so padding next to a border is 1 less.
- Where Figma has line height 14 or 16 on one-line text, keep 20 and take the difference back with negative margins.
- Margins on `Icon` do nothing. Put it in a `View`.
- Anything that fades as a whole with `opacity-*` needs `needsOffscreenAlphaCompositing`. Without it Android fades
  the background and the text separately.
- iOS and Android look the same. System behavior differs: back gesture, keyboard, dialogs, date pickers, haptics.

## Figma property → React prop rules
| Figma | React | Example |
|---|---|---|
| Variant property | same name in camelCase; values identical (lowercase) | `Variant=outline` → `variant="outline"` |
| `State=Pressed / Focused` | no prop; handled in code | — |
| `State=Disabled / Loading` | `disabled` / `loading` | `<Button loading>` |
| Boolean `Show X` + `X` | one optional prop `x` (passing it = shown) | `Show Left Icon` + `Left Icon` → `leftIcon={Plus}` |
| Text property | camelCase of its name | `Button Text` → `buttonText`, `Link Text` → `linkText` |
| Yes/No or true/false variant | boolean | `Gradient=true` → `gradient` |
| Numeric size steps (`Size=12`) | same value | `<Spinner size={8}>` |

Variant values in Figma are lowercase, with `true`/`false` for yes and no. Every component's Code Connect template
(`*.figma.ts`) shows the exact mapping for that component; find it with
`grep -rl "node-id=<id with - instead of :>" packages/mobile-ui/src`.

## Changing the library
**Tokens.** A new or changed token always starts in Figma. To bring it into the code, inside `packages/mobile-ui`:
1. Run `node scripts/figma-tokens.mjs script` and run the printed code with the Figma tool `use_figma`. It only reads.
2. If it returns `same: true`, the code has everything. Otherwise save the result to a file outside the repository
   and run `node scripts/figma-tokens.mjs merge <file>`. It lists what changed. If `unknownGroups` is not empty,
   decide about the new group in `scripts/figma-tokens.template.js` first.
3. Run `npm run build:theme`. For a new token it stops until you put it into `SAME_NAME`, `RENAMED` or `LEFT_OUT` in
   `scripts/build-theme.mjs` and describe its purpose in `token-purposes.json`.
4. Show the owner what changed before you commit it.

**New component** (the `sync-from-figma` skill, step 5, runs this):
1. Read it in Figma: variants, properties, tokens, light and dark.
2. Start from the `uniwind` version in React Native Reusables if one exists, then restyle it.
3. Create `packages/mobile-ui/src/components/<name>/` with the component, `.stories.tsx` (every variant and state),
   `.test.tsx`, `README.md` (the spec) and `<name>.figma.ts` (Code Connect template; node IDs are in
   `docs/figma-nodes.json`).
4. Export it from `src/index.ts` and record differences from Figma in `FIGMA-FIXES.md`.
5. Warn the owner if the component is a web pattern rather than a mobile one.

**Rules for components:**
- No hard-coded colors, spacing, radius or type sizes.
- Pressed and Focused are handled in code. `disabled` and `loading` are props.
- Touch area is at least 48 × 48. Inputs, selects and medium text buttons are visibly 48 high. Smaller elements keep
  their Figma size and get a larger `hitSlop`.
- Every interactive element has a role, a name and its state for VoiceOver and TalkBack. Icon-only buttons require a
  label. Respect reduced motion.
- The `focus:` class does nothing on a `Pressable` in the app. Track focus with `onFocus` and `onBlur`, as Button
  does, and draw the ring from `focus-ring`.
- Text that a screen reader hears but nobody sees (Back, Close) is a prop with an English default. The app
  translates it.
- On Android a view that gets its background later can lose its rounding. If it does, give it a new `key` with the
  change, as the day in `Calendar` does.
- Never call `dismiss` on a sheet that was not open. It then refuses to open.

**Compare with Figma.** `apps/mobile/src/app/compare/` has screens that show components the way their Figma pages
do (`button`, `form`, `controls`, `display`, `navigation`, `sheet`, `content`, `actions`, `inputs`, `calendar`,
`charts`, `icons`). Open one with `?theme=light` or `?theme=dark`, scroll with `&y=800`. `compare/measure` draws 147
specimens at their Figma size and sends real positions, sizes, colors and fonts to
`apps/mobile/scripts/figma-compare`. After changing a component run `node apps/mobile/scripts/figma-compare/recv.mjs`
in the background, then `bash apps/mobile/scripts/figma-compare/run.sh ios light` (also `android`, `dark`).
Remaining differences must be listed in `FIGMA-FIXES.md`. Looking at screenshots is not enough. The Figma side is
`figma-compare/figma.json`; after a change in Figma refresh it with
`node apps/mobile/scripts/figma-compare/figma-read.mjs script <ids>` (run with `use_figma`) and `… save <file>`.

**Which components changed in Figma:** `packages/mobile-ui/docs/figma-fingerprints.json` stores a fingerprint of
every Code Connect component from when code last matched Figma. Inside `packages/mobile-ui`,
`node scripts/figma-fingerprints.mjs --script` prints a read-only `use_figma` script; run it on the project's Figma
file, save the result, then `--compare <file>` lists changed and missing components and `--save <file>` stores the
new baseline once code matches again. Run on a duplicated Figma file, `--compare` also tells whether it kept every
component (`MISSING IN FIGMA`).
`--detail <name>` with `--diff` shows what changed in one component.

**Definition of done:** type checks, linting and tests pass, and the component was compared with Figma in light and
dark on the iOS Simulator and an Android emulator. If one could not be checked, say so. Never claim it was.

**Known and accepted:**
- White text on `success`, `warning` and `info` is below the 4.5:1 contrast minimum. The owner chose to keep the
  Figma colors. Do not put small essential text on them.
- Pressed is 60 % opacity, Disabled and Loading are 50 %, as in Figma.

**Commands** (run from the repository root):
| Command | Does |
|---|---|
| `npm install` | Install everything |
| `npm run ios` / `npm run android` | Build and open the development app. Expo Go is not used |
| `npm run storybook` | Component catalog, opened in the same development app |
| `npm run check` | Lint, types, project file, tokens, specs and tests together. GitHub runs the same. Run it before every commit |
| `npm run build:docs` | Rebuilds `docs/components.md`, `docs/figma-nodes.json`, `docs/figma-descriptions.json` and `docs/figma-guidelines/components.md` after a spec changes |
| `npm run build:icons` | Rebuilds the icon sets from `packages/mobile-ui/assets/figma` |
| `npm run build:theme` | Rebuilds `src/theme.css`, `tokens/tokens.json` and `docs/tokens.md` from the Figma snapshot. Never edit those by hand |
| `node scripts/new-prototype.mjs <name>` | Starts a prototype: its screens folder with All states, data folder and research folder |
| `node scripts/a11y-check.mjs [words]` | Checks every screen (or those whose test name has the words) for VoiceOver and TalkBack |
| `node scripts/screen-inventory.mjs <screen.tsx>` | Lists what a screen is built from, with Figma nodes (used by `prototype-to-figma`) |
| `node evals/run.mjs --tasks <id>` | Runs agent evals (costs agent sessions; see `evals/README.md`) |

## Component specs and Figma descriptions
The `README.md` of a component is its spec: what agents and Figma are told about it. All have the same format, copy
`button/README.md`. A folder with more components, such as `item`, has one spec with a table for each.
- Write what the code does, checked in the code. `npm run check:specs` compares props, values, examples and Figma
  variants and prints what differs.
- If a spec and the code disagree, the code is right. Fix the spec and say so.
- After a change raise `spec-version` and run `npm run build:docs`. The Figma descriptions then differ from Figma
  until they are written there (below).
- Variant values in Figma are lowercase, with `true`/`false` for yes and no. A Code Connect template reads them by
  exactly these names, and `check:specs` fails when one is missing in the snapshot.
- Figma library guidelines (`docs/figma-guidelines/`): `components.md` is generated; the other files are hand-written,
  condensed from `DESIGN_SYSTEM.md` and the design rules. Update them when those change. A person uploads them.

**Writing to Figma**, only after an explicit yes from the owner, and inside `packages/mobile-ui`:
1. Save a named version with the Figma tool `save_file_version` first.
2. Descriptions: `node scripts/figma-docs.mjs script` prints small code for `use_figma` that sets the documentation
   links and returns the nodes whose text differs (`textDiffers`); `node scripts/figma-docs.mjs script <ids>` writes
   those texts, in parts under 50 KB (`--part 2`, …; the first line says how many).
3. A renamed variant or property: change the Code Connect template and the spec in the same step, then run
   `node scripts/figma-components.mjs script`, run the printed code with `use_figma` (it only reads), save the result
   outside the repository and run `node scripts/figma-components.mjs save <file>`.
4. Read back what was written and compare it, then log it in `docs/figma-changes.md` with before and after.

## Never (a human does these)
- Write to Figma, push to GitHub, publish Code Connect, start a cloud build or submit to a store without an explicit
  yes from the owner.
- Publish Code Connect yourself. When the owner asks, start `bash packages/mobile-ui/scripts/figma-publish.sh` in the
  Terminal panel. It asks for their Figma token in a macOS window (never in the terminal or the chat), runs a dry run,
  asks to confirm and publishes; it is done at "✅ Hotovo.". How to create the token: `NEW_PROJECT_GUIDE.md`.
- Ask for, read, store or type passwords, tokens or signing certificates. The owner does sign-ins and publishing.
