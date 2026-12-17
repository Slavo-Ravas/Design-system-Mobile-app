# Design rules: default

The design rules every new mobile screen follows, so screens stay consistent without guessing.
They come from the screens of the sample app (`apps/mobile/src/app`), the component specs and the owner's decisions
recorded in `PLAN.md`. The same screens are drawn on the Figma page `Templates`; the recipes (R) put the rules together per kind of screen.

**Format** (`npm run check` reads it): one `### <ID> <title>` per rule, then
- **Rule:** what to do, with components and token classes;
- **Set by:** `template` (seen in a sample app screen) or `designer` (a decision of the owner);
- **Source:** the screen file, or the decision and where it is written;
- **Code:** where the rule can be seen in code (optional).

**A project's own rules.** These are the base template's defaults. A project that has designed its own templates
gets `docs/design-rules/project.md` (same format, every ID of this file, its own values) and sets
`designRules.source` to `project` in `project.config.json`; the design-rules skill writes it. `npm run check` fails
when `project.md` lacks a rule of this file, so rules the base adds later get decided, not skipped.

IDs never change meaning. A removed rule keeps its ID retired; a new rule gets the next free number.
When a request asks for something else, follow the request and name the rule it breaks.

## P · Principles

### P-01 Content first
- **Rule:** The interface stays neutral: `bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`. Colour carries only meaning (primary action, error, status) and data (charts). No decorative colour and no coloured section backgrounds.
- **Set by:** template
- **Source:** all screens of the sample app

### P-02 One main action
- **Rule:** At most one default (primary) `Button` or one `FloatingButton` per screen. Other actions are `outline`, `ghost` or `link`, or icon actions in the `TopBar`.
- **Set by:** template
- **Source:** `expense/new.tsx` (Send for approval), `(tabs)/expenses.tsx` (FloatingButton), `expense/[id].tsx` (Withdraw is outline)

### P-03 Hierarchy by type, not colour
- **Rule:** Levels differ by `Text` variant and muted colour (`text-muted-foreground`), never by hue.
- **Set by:** template
- **Source:** all screens of the sample app

### P-04 Every state, same layout
- **Rule:** Every list, form and data screen has loading, empty, error and worst-case states. Loading and empty keep the layout of the loaded screen.
- **Set by:** template
- **Source:** `(tabs)/index.tsx`, `(tabs)/expenses.tsx`, `expense/[id].tsx`; the "No connection" switch in `(tabs)/settings.tsx`

### P-05 Same look, native behaviour
- **Rule:** iOS and Android look the same. System behaviour follows the platform: back gesture, keyboard, dialogs, date and time pickers, haptics.
- **Set by:** designer
- **Source:** `PLAN.md` → Tvoje rozhodnutia → Platformy

### P-06 Light by default
- **Rule:** The app starts in light. Dark is turned on in the app's settings. Every screen must work in both themes with the same token classes.
- **Set by:** designer
- **Source:** `PLAN.md` → Tvoje rozhodnutia → Téma
- **Code:** `apps/mobile/src/app/(tabs)/settings.tsx`

### P-07 Library first
- **Rule:** Build screens only from library components. Do not restyle one component to look like another and do not build a one-off copy in the app; if something is missing, say so and propose it.
- **Set by:** designer
- **Source:** `CLAUDE.md` → Building prototypes

## L · Layout

### L-01 Frame
- **Rule:** Design at 375 × 812 points, the width of the bars in the Figma library. Content must also work at 320 wide and on large phones: rows stretch, nothing has a fixed width.
- **Set by:** designer
- **Source:** decision 2026-12-17 (phase 4); `Bottom Navigation` is 375 wide in Figma

### L-02 Top bar
- **Rule:** Every screen except sign-in starts with `TopBar`. A main tab has only a title and at most two icon actions; a screen opened from another has `onBackPress` (Back). The bar gets a background and a line (`scroll`) once the content moves under it.
- **Set by:** template
- **Source:** `lib/screen.tsx`, `(tabs)/index.tsx`, `expense/[id].tsx`
- **Code:** `apps/mobile/src/lib/screen.tsx`

### L-03 Main sections
- **Rule:** 3 to 5 main sections go into `BottomNavigation`, each with an icon and a one-word label. Screens opened from a section cover the bottom bar.
- **Set by:** template
- **Source:** `(tabs)/_layout.tsx`

### L-04 Screen padding
- **Rule:** Content has 16 side padding (`px-4`), 16 at the top under the bar (`pt-4`) and 32 at the bottom (`pb-8`). Lists of rows (`ItemGroup`, `ActionItemGroup`, a list with `Divider`) run edge to edge (`-mx-4`); their rows carry their own padding.
- **Set by:** template
- **Source:** `lib/screen.tsx`, `(tabs)/index.tsx`, `expense/[id].tsx`

### L-05 Fixed button at the bottom
- **Rule:** The main action of a form or detail sits in a footer under the scrolling content: 16 sides, 8 above, the safe area or at least 16 below. It moves above the keyboard.
- **Set by:** template
- **Source:** `lib/screen.tsx` (`footer`), `expense/new.tsx`, `expense/[id].tsx`

### L-06 Floating button
- **Rule:** A list screen whose main action is "add" uses `FloatingButton` 16 from the right and bottom edges. The list ends with 96 of empty space (`h-24`) so the last row is not hidden.
- **Set by:** template
- **Source:** `(tabs)/expenses.tsx`

### L-07 Search and filters
- **Rule:** Above a list: `SearchInput` (16 sides), then a horizontally scrolling row of `Chip`s (8 apart, 16 at the edges), 12 between them, 8 above and 12 below. They do not scroll away with the list.
- **Set by:** template
- **Source:** `(tabs)/expenses.tsx`

### L-08 Safe areas
- **Rule:** Nothing touches the status bar, the notch or the home indicator. `TopBar` and `BottomNavigation` add the safe area themselves; a screen without them (sign-in) adds it to its content.
- **Set by:** template
- **Source:** `sign-in.tsx`, `lib/screen.tsx`

### L-09 Forms open as screens
- **Rule:** A screen with a form opens as a normal screen with Back, not as a native modal, because a modal covers toasts and bottom sheets. Short choices and pickers open in a `BottomSheet`.
- **Set by:** designer
- **Source:** `CLAUDE.md` → Building prototypes

## S · Spacing

### S-01 Spacing steps
- **Rule:** Use these gaps: 4 between text that belongs together (title and description), 8 between controls side by side, 12 between a heading and its group, 24 between blocks of a screen and between form fields. 32 only around a centred block (sign-in, empty state). Every value is a spacing token (`gap-1`, `gap-2`, `gap-3`, `gap-6`, `gap-8`).
- **Set by:** template
- **Source:** `lib/screen.tsx` (`gap-6`), `(tabs)/settings.tsx` (`gap-3`), `sign-in.tsx` (`gap-8`, `gap-6`, `gap-2`), `expense/[id].tsx` (`gap-1`)

### S-02 Rows are divided, not spaced
- **Rule:** Rows of a list are separated by `Divider` or sit in an `ItemGroup`, never by gaps between them.
- **Set by:** template
- **Source:** `(tabs)/expenses.tsx`, `(tabs)/index.tsx`

### S-03 Section heading
- **Rule:** A group on a screen gets a heading `Text variant="large"` with `role="heading"`, 12 above its content (8 when a link such as "See all" sits on the right).
- **Set by:** template
- **Source:** `(tabs)/settings.tsx`, `(tabs)/index.tsx`

## T · Typography

### T-01 Screen title
- **Rule:** The screen title lives in `TopBar`, one to three words, the same as the row or button that led there. Sign-in, which has no bar, uses `Text variant="h2"`.
- **Set by:** template
- **Source:** `sign-in.tsx`, TopBar spec

### T-02 Big value
- **Rule:** The one number a screen is about (an amount, a total) is `Text variant="h2"`, with its status `Badge` under it.
- **Set by:** template
- **Source:** `expense/[id].tsx`, `(tabs)/index.tsx`

### T-03 Text sizes
- **Rule:** Default text is `text-sm` (14), reading text `text-base` (16), supporting text and descriptions `text-muted-foreground`, badges and captions `text-xs` (12). Pick weight through `Text` variants, never `fontWeight`.
- **Set by:** template
- **Source:** `docs/tokens.md`, all screens

### T-04 Sentence case
- **Rule:** Titles, labels and buttons are in sentence case ("New expense"). Buttons name the action ("Send for approval", "Withdraw"), not "OK" or "Submit".
- **Set by:** template
- **Source:** all screens of the sample app

### T-05 Large system text
- **Rule:** Never turn off font scaling and never use fixed heights. Text in bars, tabs, pagination, calendar days and charts stops at 150 %; elsewhere it grows freely and layouts must wrap.
- **Set by:** designer
- **Source:** `CLAUDE.md` → Rules for components (`BAR_TEXT_LIMIT`)

## C · Colour and shape

### C-01 Surfaces
- **Rule:** The screen is `bg-background`. Raised blocks are `Card` (`bg-card`, `rounded-xl`, `shadow-sm`). Floating layers are `BottomSheet` and `toast()`. No other surface colours.
- **Set by:** template
- **Source:** `(tabs)/index.tsx`, `docs/tokens.md`

### C-02 Primary colour
- **Rule:** `primary` only for the one main action and the chosen state (checked, active tab, focused field).
- **Set by:** template
- **Source:** `docs/tokens.md` → bg-primary

### C-03 Status colours
- **Rule:** Status is a `Badge` with a word, never a colour alone. `success`, `warning` and `info` are only for badges and alerts; never put small essential white text on them (contrast below 4.5:1, accepted by the owner).
- **Set by:** designer
- **Source:** `PLAN.md` → Kontrast success, warning, info; `features/expenses/expense-row.tsx`

### C-04 Errors
- **Rule:** An error of one field is `errorText` of `Field`. An error of the whole screen (it did not load) is `Alert variant="error"` with a "Try again" button. An action that failed is `toast({ type: 'error' })`.
- **Set by:** template
- **Source:** `lib/screen.tsx` (`LoadError`), `expense/new.tsx`, `expense/[id].tsx`

### C-05 Chart colours
- **Rule:** Charts use `chart-1` to `chart-5` in this order, only for data.
- **Set by:** template
- **Source:** `(tabs)/index.tsx`, `docs/tokens.md`

## D · Touch and sizes

### D-01 Touch area
- **Rule:** Every control has a touch area of at least 48 × 48. Inputs, selects and medium text buttons are visibly 48 high; smaller elements keep their Figma size and get a larger touch area.
- **Set by:** designer
- **Source:** `PLAN.md` → Tvoje rozhodnutia → Dotyk

### D-02 Pressed and disabled
- **Rule:** Pressed is 60 % opacity, Disabled and Loading 50 % (Loading adds a spinner). No hover anywhere.
- **Set by:** designer
- **Source:** `PLAN.md` → Pressed, Disabled, Loading

### D-03 Icon-only buttons
- **Rule:** Every icon-only button has a label for VoiceOver and TalkBack ("New expense").
- **Set by:** template
- **Source:** `(tabs)/index.tsx`, `(tabs)/expenses.tsx`

## K · Choosing components

### K-01 Status badges
- **Rule:** The status of a record is a `Badge` with a word, by meaning: done or approved `success`; waiting for someone `pending`; in progress `info`; draft, inactive or cancelled `outline`; error, rejected or overdue `error`.
- **Set by:** designer
- **Source:** decision 2026-12-17; `features/expenses/expense-row.tsx`
- **Code:** `apps/mobile/src/features/expenses/expense-row.tsx`

### K-02 Actions on a record
- **Rule:** Tapping a row opens the detail; actions on the record are there. The main one is the footer button (L-05). With more than one secondary action, a "…" icon button in the `TopBar` opens a `BottomSheet` listing them, the destructive one last. No swipe or long-press actions.
- **Set by:** designer
- **Source:** decision 2026-12-17; `expense/[id].tsx`
- **Code:** `apps/mobile/src/app/expense/[id].tsx`

### K-03 Lists of records
- **Rule:** Records are rows (`Item`) divided by `Divider`, edge to edge, loading more while scrolling. A short overview on another screen shows at most 3 rows in an `ItemGroup` with a `link` Button "See all". No `Table` or `Pagination` for records.
- **Set by:** template
- **Source:** `(tabs)/expenses.tsx`, `(tabs)/index.tsx`

## B · Behaviour

### B-01 Loading
- **Rule:** The first load of a screen shows `Skeleton` in the shape of the content (`variant="card"` for cards, rows for lists). A button that waits shows `loading`. `Spinner` only where nothing has a shape yet.
- **Set by:** template
- **Source:** `(tabs)/index.tsx`, `(tabs)/expenses.tsx`, `expense/new.tsx`

### B-02 Empty
- **Rule:** No data is `Empty` with an icon, a title, one sentence and the action that fills it ("New expense"). No search results is `Empty` with a way back ("Show all").
- **Set by:** template
- **Source:** `(tabs)/index.tsx`, `(tabs)/expenses.tsx`

### B-03 Forms
- **Rule:** Every control sits in `Field` with a visible label; the placeholder only shows an example. The submit button stays enabled; errors appear under the fields after it is pressed. After success go back and confirm with `toast({ type: 'success' })`. After failure keep what was typed and say so in an error toast.
- **Set by:** template
- **Source:** `expense/new.tsx`, `sign-in.tsx`

### B-04 Keyboard
- **Rule:** The right keyboard per field (`email-address`, `decimal-pad`), Next moves to the next field, the last one submits. The footer button moves above the keyboard; dragging a list hides the keyboard.
- **Set by:** template
- **Source:** `sign-in.tsx`, `lib/screen.tsx`, `(tabs)/expenses.tsx`

### B-05 Destructive actions
- **Rule:** Prefer an action that can be undone: do it at once and offer Undo in a `toast()`. If it cannot be undone, ask first with the system dialog (`Alert.alert` from React Native) naming the action ("Delete expense").
- **Set by:** template
- **Source:** `expense/[id].tsx` (Withdraw + Undo), Button spec

### B-06 Refresh and new rows
- **Rule:** Lists of server data refresh by pulling down. New rows appear at the top and stay visible.
- **Set by:** template
- **Source:** `(tabs)/expenses.tsx`

### B-07 Choosing
- **Rule:** 2–4 options `RadioButton`, 5–15 `Select`, a long list `Combobox`, any number `Checkbox`, a setting that applies at once `Switch` (label left, control right in settings), a filter above a list `Chip`, parts of one screen `Tabs`, a row that leads somewhere `ActionItem`.
- **Set by:** designer
- **Source:** `CLAUDE.md` → Using the library in an app (Choosing)

### B-08 Realistic content
- **Rule:** Use real-looking names, amounts and dates; no "Lorem ipsum" or "Item 1". Show at least one long name and one empty optional value. English unless the request says otherwise.
- **Set by:** designer
- **Source:** decision 2026-12-17 (phase 4)

## F · Formatting

### F-01 Language and currency
- **Rule:** Every amount, number, percentage and date is formatted with `Intl` in the project's language and currency, never by hand. Default: English (`en`) and EUR ("€1,234.56", "87%"). Keep the formatters in the feature's `format.ts`.
- **Set by:** designer
- **Source:** decision 2026-12-17; `features/expenses/format.ts`
- **Code:** `apps/mobile/src/features/expenses/format.ts`

### F-02 Dates
- **Rule:** An exact date is "Oct 28, 2026" (English default); a month in a chart is "Oct". Relative time only as an addition where time to or since matters: "3 days overdue · Oct 28, 2026".
- **Set by:** designer
- **Source:** `features/expenses/format.ts`; decision 2026-12-17

### F-03 Amounts in rows
- **Rule:** In a row the amount sits on the right, above the status `Badge`; on a detail the main amount is the big value (T-02).
- **Set by:** template
- **Source:** `features/expenses/expense-row.tsx`, `expense/[id].tsx`

### F-04 Missing values
- **Rule:** An empty optional value shows "—" in `text-muted-foreground`; the row stays, so every record has the same layout.
- **Set by:** designer
- **Source:** decision 2026-12-17

## W · Copy

### W-01 Tone
- **Rule:** English unless the project says otherwise. Direct and friendly: "you", short sentences, no jargon, no exclamation marks. Sentence case (T-04).
- **Set by:** designer
- **Source:** all screens of the sample app; decision 2026-12-17

### W-02 Errors
- **Rule:** Say what happened and what to do: "Expenses did not load. Check your connection and try again." A field error says what to enter: "Enter an amount, for example 12.50."
- **Set by:** template
- **Source:** `lib/screen.tsx`, `expense/new.tsx`, `sign-in.tsx`

### W-03 Empty states
- **Rule:** A title that says what is missing ("No expenses yet", "Nothing found"), one sentence on what to do, and the action (B-02).
- **Set by:** template
- **Source:** `(tabs)/index.tsx`, `(tabs)/expenses.tsx`

### W-04 Confirmations
- **Rule:** A success toast names what happened in a few words ("Expense sent for approval"). A failed action says what did not happen and what to do ("Not sent" · "Your text stays here. Check your connection and try again.").
- **Set by:** template
- **Source:** `expense/new.tsx`, `expense/[id].tsx`

### W-05 One name per thing
- **Rule:** The same thing has the same name on every screen. An assignment keeps a glossary of its terms in its `README.md` (ui-design-flow); ask when a term is unclear.
- **Set by:** designer
- **Source:** decision 2026-12-17

## A · Accessibility

### A-01 Screen readers
- **Rule:** Everything VoiceOver and TalkBack reach has a role, a name and its state. Icon-only buttons have a label (D-03), charts an `accessibilityLabel` that says what they show, decorative images none.
- **Set by:** designer
- **Source:** `CLAUDE.md` → Rules for components; `(tabs)/index.tsx`

### A-02 Contrast and motion
- **Rule:** Text keeps 4.5:1 against its background, except the accepted white text on `success`, `warning` and `info` (C-03). Animations respect reduced motion.
- **Set by:** designer
- **Source:** `CLAUDE.md` → Changing the library (Known and accepted, Rules for components)

## G · Charts

### G-01 Chart types
- **Rule:** As the chart spec says: comparing things or a few periods `BarChart`; change over many periods `LineChart`; parts of a whole, at most five, `PieChart variant="donut"`; one value out of a maximum `RadialChart`; how much of a task is done `Progress`. One or two numbers are `Text`, not a chart. Every chart sits in a `ChartCard`.
- **Set by:** template
- **Source:** `packages/mobile-ui/src/components/chart/README.md`, `(tabs)/index.tsx`

### G-02 Chart details
- **Rule:** The `ChartCard` description says the period and what is counted ("Last five months, without rejected expenses"); the series label gives the unit ("Amount in €"). One series has no legend, two or more have one. Show the values on the bars when there are few of them.
- **Set by:** template
- **Source:** `(tabs)/index.tsx`

## R · Screen recipes

Each recipe puts the rules above together. Every one exists in the sample app (the code to copy) and on the Figma page
`Templates` (`22883:2`, a section per recipe with its states and a dark copy). Copy the code, then change the content.
Every screen except sign-in starts with `Screen` from `apps/mobile/src/lib/screen.tsx`: top bar, scrolling content,
keyboard and a fixed button at the bottom (L-02, L-04, L-05).

### R-01 Sign-in
- **Rule:** No top bar; content centred vertically, 16 at the sides, safe area added by hand (L-08). `Text variant="h2"` title and one muted sentence, 8 apart (T-01). `Field` + `Input` for email (`keyboardType="email-address"`) and password (`secureTextEntry`, `InputAddonButton` to show it), 24 apart (S-01, B-04). One default `Button` "Sign in" with `loading` while it waits (P-02, B-01). States: field errors after pressing the button (B-03).
- **Set by:** template
- **Source:** Figma `Templates / Sign-in`
- **Code:** `apps/mobile/src/app/sign-in.tsx`

### R-02 Overview (dashboard)
- **Rule:** `TopBar` with the section title and one icon action (Plus, "New expense") (L-02, D-03), `BottomNavigation` below (L-03). `Card` with the key number (`Text variant="h2"`, T-02), `ChartCard` + `BarChart` (G-01). Heading "Latest" (`Text variant="large"`) with a `link` Button "See all", then 3 rows in an `ItemGroup`, edge to edge (S-03, K-03). States: `Skeleton variant="card"` while loading, `Empty` with "New expense", `Alert variant="error"` with "Try again" (P-04, B-01, B-02, C-04).
- **Set by:** template
- **Source:** Figma `Templates / Overview`
- **Code:** `apps/mobile/src/app/(tabs)/index.tsx`

### R-03 List
- **Rule:** `TopBar` title; under it `SearchInput` and a scrolling row of `Chip` filters that stay in place (L-07). Rows (`Item` with `ItemMedia` and a status `Badge`) divided by `Divider`, edge to edge (S-02, K-01, K-03). `FloatingButton` (Plus, "New expense") bottom right, 96 empty at the end of the list (L-06, P-02). Pull to refresh, new rows at the top (B-06). States: 5 `Skeleton` rows, `Empty` "Nothing found" with "Show all", error `Alert` above the list (B-01, B-02, C-04).
- **Set by:** template
- **Source:** Figma `Templates / List`
- **Code:** `apps/mobile/src/app/(tabs)/expenses.tsx`

### R-04 Detail
- **Rule:** `TopBar` with Back (L-02). Big value `Text variant="h2"` with the status `Badge` under it (T-02). `Alert variant="error"` when the record was rejected (C-04). Facts as `Item`s with boxed `ItemMedia` in an `ItemGroup`; a note as label + muted text, "—" when empty (F-04). Footer: `outline` Button "Withdraw"; after it, go back and show a toast with Undo (L-05, B-05, K-02). States: `Skeleton variant="card"`, `Empty` "Expense not found", error `Alert` (P-04).
- **Set by:** template
- **Source:** Figma `Templates / Detail`
- **Code:** `apps/mobile/src/app/expense/[id].tsx`

### R-05 Form
- **Rule:** Opens as a normal screen with Back, not a modal (L-09). `Field` with a label for every control: `Input`, `Input` with a € addon and `decimal-pad`, `Select`, `DatePicker`, `Textarea` with the description "Optional…", 24 apart (B-03, B-07, S-01). Footer: default `Button` "Send for approval", `loading` while sending, never disabled (L-05, B-03). After success: back + `toast({ type: 'success' })`; after a failure: error toast, the text stays (B-03, W-04). States: field errors after pressing the button.
- **Set by:** template
- **Source:** Figma `Templates / Form`
- **Code:** `apps/mobile/src/app/expense/new.tsx`

### R-06 Settings
- **Rule:** `TopBar` title, `BottomNavigation` below. Account as `Item variant="outline"` with `Avatar` initials. Groups: heading `Text variant="large"` + `SwitchGroup` of `Switch` rows with label, description and the control on the right, 12 apart (S-03, B-07). `outline` Button "Sign out", then the app version in small muted text, centred (P-02).
- **Set by:** template
- **Source:** Figma `Templates / Settings`
- **Code:** `apps/mobile/src/app/(tabs)/settings.tsx`
