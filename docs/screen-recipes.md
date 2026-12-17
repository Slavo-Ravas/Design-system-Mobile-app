# Screen recipes

Six kinds of screen that most mobile apps need. Each one exists in the sample app (the code to copy) and on the
Figma page `Templates` (`22883:2`, the design to copy; each recipe is a section with its states and a dark copy). Start a new screen from the closest recipe, then check it against
`docs/design-rules/default.md` (rule IDs in brackets).

Every screen except sign-in starts with `Screen` from `apps/mobile/src/lib/screen.tsx`: top bar, scrolling content,
keyboard and a fixed button at the bottom [L-02, L-04, L-05].

## 1. Sign-in
Code `apps/mobile/src/app/sign-in.tsx` · Figma `Templates / Sign-in`
- No top bar. Content centred vertically, 16 sides, safe area added by hand [L-08].
- `Text variant="h2"` title and one muted sentence, 8 apart [T-01].
- `Field` + `Input` for email (`keyboardType="email-address"`) and password (`secureTextEntry`, `InputAddonButton` to show it), 24 apart [S-01, B-04].
- One default `Button` "Sign in" with `loading` while it waits [P-02, B-01].
- States: field errors after pressing the button [B-03].

## 2. Overview (dashboard)
Code `apps/mobile/src/app/(tabs)/index.tsx` · Figma `Templates / Overview`
- `TopBar` with the section title and one icon action (Plus, "New expense") [L-02, D-03]. `BottomNavigation` below [L-03].
- `Card` with the key number (`Text variant="h2"`) [T-02], `ChartCard` + `BarChart` [C-05].
- Heading "Latest" (`Text variant="large"`) with a `link` Button "See all", then 3 rows in an `ItemGroup`, edge to edge [S-03, L-04].
- States: `Skeleton variant="card"` while loading, `Empty` with "New expense", `Alert variant="error"` with "Try again" [P-04, B-01, B-02, C-04].

## 3. List
Code `apps/mobile/src/app/(tabs)/expenses.tsx` · Figma `Templates / List`
- `TopBar` title. Under it `SearchInput` and a scrolling row of `Chip` filters; they stay in place [L-07].
- Rows (`Item` with `ItemMedia` and a status `Badge`) divided by `Divider`, edge to edge [S-02, C-03].
- `FloatingButton` (Plus, "New expense") bottom right; 96 empty at the end of the list [L-06, P-02].
- Pull to refresh, new rows at the top [B-06].
- States: 5 `Skeleton` rows, `Empty` "Nothing found" with "Show all", error `Alert` above the list [B-01, B-02, C-04].

## 4. Detail
Code `apps/mobile/src/app/expense/[id].tsx` · Figma `Templates / Detail`
- `TopBar` with Back [L-02].
- Big value `Text variant="h2"` with the status `Badge` under it [T-02].
- `Alert variant="error"` when the record was rejected [C-04].
- Facts as `Item`s with boxed `ItemMedia` in an `ItemGroup`; a note as label + muted text [L-04].
- Footer: `outline` Button "Withdraw"; after it, go back and show a toast with Undo [L-05, B-05].
- States: `Skeleton variant="card"`, `Empty` "Expense not found", error `Alert` [P-04].

## 5. Form
Code `apps/mobile/src/app/expense/new.tsx` · Figma `Templates / Form`
- Opens as a normal screen with Back, not a modal [L-09].
- `Field` with a label for every control: `Input`, `Input` with a € addon and `decimal-pad`, `Select`, `DatePicker`, `Textarea` with a description "Optional…", 24 apart [B-03, B-07, S-01].
- Footer: default `Button` "Send for approval", `loading` while sending, never disabled [L-05, B-03].
- After success: back + `toast({ type: 'success' })`. After failure: error toast, text kept [B-03].
- States: field errors after pressing the button.

## 6. Settings
Code `apps/mobile/src/app/(tabs)/settings.tsx` · Figma `Templates / Settings`
- `TopBar` title, `BottomNavigation` below.
- Account as `Item variant="outline"` with `Avatar` initials.
- Groups: heading `Text variant="large"` + `SwitchGroup` of `Switch` rows with label, description and the control on the right, 12 apart [S-03, B-07].
- `outline` Button "Sign out", then the app version in small muted text, centred [P-02].
