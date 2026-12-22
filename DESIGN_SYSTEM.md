# Design System guide for prototyping — `@vacuumlabs/mobile-ui`

> **Read this before building any screen or prototype in this repo.** It tells you *which* component to pick, *how*
> screens must behave, and *how* to set up a prototype. Exact props and code examples live in each component's spec
> (`packages/mobile-ui/src/components/<name>/README.md`), listed in the index
> [`packages/mobile-ui/docs/components.md`](packages/mobile-ui/docs/components.md); tokens in
> [`packages/mobile-ui/docs/tokens.md`](packages/mobile-ui/docs/tokens.md). Figma: the file in `project.config.json`
> (`figmaFile`) · Storybook: `npm run storybook` (in the app on the simulator).

**Source of truth:** Figma = how things look · library code = how things behave · component spec = props and rules.
If this guide disagrees with the code or a spec, the code wins. Tell the user about the mismatch.

---

## 1. Building a prototype

### 1.1 Workflow
Use a skill when one fits: **`ui-design-flow`** for an assignment (a Jira ticket or a brief) taken from user story to
prototype, **`figma-to-prototype`** for Figma screens, **`prototype-to-figma`** to redraw a prototype in Figma. By hand:
1. **Understand the request.** Identify the screens, the main task on each, and the data shown.
2. **Pick components with §3 and §4.** Use only what is exported from `@vacuumlabs/mobile-ui`. Never write new markup
   for something a component covers. For a missing piece, compose existing components and say so in your reply.
3. **Check the API.** Find the component in `components.md` and read its spec.
4. **Start from the closest recipe** (§5) and copy its screen from the sample app: `Screen` from
   `apps/mobile/src/lib/screen.tsx` (top bar, scrolling, keyboard, fixed bottom button), TanStack Query with a fake API
   (`features/expenses/api.ts`), TanStack Form with `Field` (`app/expense/new.tsx`), Zustand only for settings.
5. **Design every state** (§4): loading, empty, error, success, worst-case data, not only the happy path.
6. **Verify.** `npm run check` (lint stops raw React Native elements the library replaces, hard-coded colours and
   made-up sizes). Run the app on the iOS Simulator and an Android emulator, click through every screen in light and
   dark and with large text. Screen readers: `node scripts/a11y-check.mjs`. The `figma-to-prototype` skill lists the details.
7. **Reply briefly.** Say what you built, how to open it, and which parts are compositions rather than library components.

### 1.2 Where a prototype lives
- **Name:** the Jira ticket key and title in kebab-case (`orb-142-trip-report`); without a ticket, a name derived from
  the assignment (`trip-report`). The same name is used for the research folder (`docs/research/<name>/`), the git
  branch (each prototype has its own, from `main`) and the Figma page.
- **A folder of screens in the one app**, not an app of its own: a mobile app needs a native build for each phone,
  which takes minutes, and each app would need its own store ID. Run `node scripts/new-prototype.mjs <name>`: it
  creates `apps/mobile/src/app/<name>/` with the **All states** screen, `apps/mobile/src/features/<name>/` for data and
  parts, and `docs/research/<name>/README.md`. Prototype screens open without signing in.
- **For the client:** the script also adds the prototype to `apps/mobile/src/features/prototypes.ts` with `ready: false`.
  Once the designer says the client may see it, set `ready: true`, `start` to its first real screen and `description`
  to one sentence for the client. How the client gets it: [`docs/client-testing.md`](docs/client-testing.md).
- Leave the sample app's screens unchanged. They are the coded templates (§5).
- Leave `packages/mobile-ui` unchanged during prototyping. If the library seems to be missing something, tell the
  user instead of adding it (a new component comes from Figma through `sync-from-figma`).

### 1.3 App setup (already in the app; keep it)
- `app/_layout.tsx`: fonts, `QueryClientProvider`, `MobileUIProvider` (needed by `BottomSheet`, `Select`, `Combobox`,
  `DatePicker`, `TimePicker` and `toast()`), the theme, and which screens need signing in.
- Imports: components from `@vacuumlabs/mobile-ui`, icons from `lucide-react-native` (passed as components:
  `icon={Plus}`), the large icon sets from their own paths: `/flags`, `/payment-icons`, `/crypto-icons`,
  `/brand-icons`, `/store-badges`.
- `goBack()` from `lib/go-back.ts` for every back button. A screen with a form opens as a normal screen, not a native
  modal (a modal covers toasts and sheets).

### 1.4 Mock data
- Fake API functions in `features/<name>/api.ts` with a delay so loading states are visible, as in
  `features/expenses/api.ts`. Read with TanStack Query, write with `useMutation`. Never `useEffect` + `fetch`.
- Realistic, domain-specific data (design rule B-08): real-looking names, amounts, dates and statuses, 5–20 rows, a
  long name, an empty optional value, one failed status. No "Lorem ipsum" or "Item 1".
- Make every state reachable from a link: `?state=empty|error|worst` for data, `?demo=<value>` for states that need a
  tap (an open sheet, a validation error), and list them all on the **All states** screen
  (`<scheme>://<name>/states`), so the designer can open each with one tap. The prototype's `_layout.tsx` draws one small
  button at the right edge of every screen; it opens a sheet with the A / B / C switch (on screens with variants) and
  every state (`lib/prototype-tools.tsx`, the list in `features/<name>/states.ts`).

---

## 2. Styling rules (summary)

The full rules are in `CLAUDE.md` → "Rules for components" and in the design rules. The ones that matter most:

- **Token classes only:** `bg-background`, `text-foreground`, `bg-card`, `bg-muted`, `text-muted-foreground`,
  `bg-primary`, `text-primary-foreground`, `text-destructive`, `border-border`… Charts only: `chart-1…5`. The same
  class works in light and dark.
- **Never:** hex or rgb values, made-up sizes (`p-[13px]`), Tailwind palette colours, `dark:` colours, `fontWeight`,
  hover, web elements (`div`). Lint stops them; fix the code, never switch the rule off.
- **Don't restyle components** through `className` (colours, heights, radius, paddings). `className` is for layout.
- **Typography:** always the library's `Text` with a `variant` (`h1`…`h4`, `p`, `large`, `small`, `muted`, `lead`);
  Geist has one file per weight. Never turn off font scaling; use minimum heights, never fixed ones.
- **Spacing:** the 4 px scale (S-01): `gap-1` text that belongs together, `gap-2` controls side by side, `gap-3` a
  heading and its group, `gap-6` blocks of a screen and form fields; rows divided by `Divider`, not gaps (S-02);
  16 at the screen's sides (L-04).
- **Touch:** every control at least 48 × 48 (D-01). Icon-only buttons need a label (D-03).
- **Light and dark:** every screen works in both; never hard-code a mode.
- **iOS and Android look the same.** System behaviour differs: back gesture, keyboard, dialogs, date pickers, haptics.

---

## 3. Component catalogue

What each component is for and when to pick something else. Full props and examples are in each spec (linked from
`components.md`). The list there is complete: a component that is not on it does not exist.

### 3.1 Actions
- `Button` — one action. One default (primary) per screen (P-02); others `outline`, `ghost` or `link`. Icon-only:
  `version="icon"` with `accessibilityLabel`.
- `FloatingButton` — the main action of a list screen ("New expense"). Not on forms or details: there the button is
  fixed at the bottom (L-05).
- `Chip` — a filter above a list. `Toggle` / `ToggleGroup` — a button that stays pressed. `ButtonGroup` — a web
  pattern kept from Figma; prefer one `Button`.

### 3.2 Forms (every control inside `Field`)
- Choosing: 2–4 options `RadioButton`, 5–15 `Select`, a long list `Combobox`, any number `Checkbox`, a setting that
  applies at once `Switch` (K, B-07).
- Text: `Input` (one line, with addons), `Textarea`, `InputOTP` (codes), `InputComplex` (a few important values),
  `SearchInput`.
- `DatePicker`, `TimePicker` — never a text input for a date. `Slider` — an approximate number.

### 3.3 Navigation
- `TopBar` — title, back and up to two actions on every screen (inside `Screen`). `BottomNavigation` — 3–5 main
  sections. `Tabs` — parts of one screen. `SearchBar`, `SearchTopBar` — search.
- `Pagination` — a web pattern kept from Figma; prefer loading while scrolling.

### 3.4 Content
- `Item` (a row of facts), `ActionItem` (a row that leads somewhere), their groups. Records are rows, not `Table`
  (K-03; `Table` is a web pattern kept from Figma).
- `Card` — things that belong together. `Badge` — a status, always with a word (K-01). `Avatar`.
- `Text`, `List`, `Blockquote`, `Code`, `Accordion`, `Carousel`, `Calendar`, `Divider`, `AspectRatio`, `ScrollArea`.

### 3.5 Feedback and overlays
- `Skeleton` — first loading, in the shape of the content. `Spinner` — only where nothing has a shape yet. `Progress`.
- `Empty` — nothing to show, with the action that fills it. `Alert` — a message for the whole screen.
- `toast()` — confirms what just happened. `BottomSheet` — a short task or a choice over the screen.
- A confirmation that cannot be undone is the system dialog (`Alert.alert` from React Native), not a sheet (B-05).

### 3.6 Charts
`BarChart`, `LineChart`, `AreaChart`, `PieChart`, `RadarChart`, `RadialChart`, always in a `ChartCard` (G-01, G-02).

### 3.7 Icon sets
`Flag`, `PaymentIcon`, `CryptoIcon`, `BrandIcon`, `StoreBadge`, each from its own import path
(`packages/mobile-ui/src/icon-sets/README.md`).

---

## 4. Behaviour rules

The behaviour of screens is in the design rules, each with an ID. The groups to read before building:
- **K · Choosing components** — status badges, actions on a record, lists of records.
- **B · Behaviour** — loading, empty, forms, keyboard, destructive actions, refresh, choosing, realistic content.
- **F · Formatting** — language and currency, dates, amounts, missing values.
- **W · Copy** — tone, errors, empty states, confirmations, one name per thing.
- **A · Accessibility** — screen readers, contrast and motion.

Mobile specifics on top of them:
- **Back:** every screen has Back in the `TopBar` except the main sections; the system back gesture and Android's back
  button do the same (`goBack()`).
- **Keyboard:** the right keyboard per field, Next to the next field, the bottom button above the keyboard (B-04).
- **Overlays:** `BottomSheet` for choices and short tasks; the system dialog for confirming what cannot be undone;
  never a native modal for a form. Never call `dismiss` on a sheet that is not open.
- **Lists:** pull to refresh; new rows at the top need `maintainVisibleContentPosition={{ disabled: true }}` (B-06).

---

## 5. Design rules and screen recipes

Every new screen follows the **design rules**: principles, layout, spacing, typography, colour, touch, choosing
components, behaviour, formatting, copy, accessibility, charts and 6 screen recipes (Sign-in, Overview, List,
Detail, Form, Settings), each rule with an ID (`L-05`), its source and, where there is one, its code.

**Which rules apply** is set in `project.config.json` → `designRules.source`
(`node packages/mobile-ui/scripts/design-rules.mjs` prints them):
- `default` → [`docs/design-rules/default.md`](docs/design-rules/default.md): the base template's rules, from its
  templates and the owner's decisions. Use them for wireframes, quick drafts and projects without their own
  templates, and tell the user the screens follow the default rules.
- `project` → `docs/design-rules/project.md`: the project's own rules, derived from the project's templates by the
  `design-rules` skill.

How to use them:
- Build a screen from the recipe (`R-01`…`R-06`) closest to it; copy its code from the sample app, then change the
  content.
- Where Figma and a rule disagree, don't pick silently: list the difference with the rule ID and let the designer
  decide (an exception for this screen, a change to the rule with the `design-rules` skill, or a fix in Figma).
- Where no rule covers a decision, ask, and suggest adding the answer to the rules.
- How the templates are designed, coded and turned into rules: [`docs/templates.md`](docs/templates.md).

---

## 6. Using Figma while prototyping
- Given a Figma link: use the Figma tools `get_design_context` / `get_screenshot` and map the properties to props as
  the component's `<name>.figma.ts` shows. Node IDs of all components are in
  `packages/mobile-ui/docs/figma-nodes.json`.
- Figma components named `_…` or `… Example …` are **layout references only**. Rebuild them from library components.
- **Code Connect** covers the components that have code. For any Figma node, find its template by searching the node
  ID in the repo: `grep -rl "node-id=<id with - instead of :>" packages/mobile-ui/src`. Its `example` is the code to
  write. After a `*.figma.ts` changes, the owner publishes again (`CLAUDE.md` → Writing to Figma).
- `node scripts/screen-inventory.mjs <screen.tsx>` lists what a coded screen is built from, with Figma nodes: the
  way back from code to Figma (`prototype-to-figma`).
