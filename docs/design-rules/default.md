# Design rules: default

The design rules every new mobile screen follows, so screens stay consistent without guessing.
They come from the screens of the sample app (`apps/mobile/src/app`), the component specs and the owner's decisions
recorded in `PLAN.md`. The same screens are drawn on the Figma page `Templates` (see `docs/screen-recipes.md`).

**Format** (`npm run check` reads it): one `### <ID> <title>` per rule, then
- **Rule:** what to do, with components and token classes;
- **Set by:** `template` (seen in a sample app screen) or `designer` (a decision of the owner);
- **Source:** the screen file, or the decision and where it is written;
- **Code:** where the rule can be seen in code (optional).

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
- **Source:** `CLAUDE.md` → Building a screen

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
- **Source:** `CLAUDE.md` → The sample app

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
- **Source:** `CLAUDE.md` → Choosing

### B-08 Realistic content
- **Rule:** Use real-looking names, amounts and dates; no "Lorem ipsum" or "Item 1". Show at least one long name and one empty optional value. English unless the request says otherwise.
- **Set by:** designer
- **Source:** decision 2026-12-17 (phase 4)
