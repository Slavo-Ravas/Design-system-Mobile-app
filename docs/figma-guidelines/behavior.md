# Behaviour

## Choosing a component
| Need | Use | Not |
| --- | --- | --- |
| One of 2–4 options | Radio Button | Select |
| One of 5–15 options | Select (opens a Bottom Sheet) | Radio Button list |
| One or more of a long list | Combobox | many Checkboxes |
| Any number of options | Checkbox | Switch |
| A setting that applies at once | Switch, control on the right | Checkbox |
| Main sections of the app (3–5) | Bottom Navigation | Tabs |
| Parts of one screen | Tabs | Bottom Navigation |
| Filter above a list | Chip | Toggle Group |
| A row that leads somewhere | Action Item | Item with a Button |
| A row that only shows facts | Item | Action Item |
| The main action of a list screen ("add") | Floating Button | Button in the bar |
| The main action of a form or detail | Button, fixed at the bottom | Floating Button |
| A short choice or picker over the screen | Bottom Sheet | a new screen |
| A date or time | Date Picker, Time Picker | Input |
| A one-time code | Input OTP | Input |

## Status of a record [K-01]
A `Badge` with a word, by meaning: done or approved `success`, waiting for someone `pending`, in progress `info`,
draft, inactive or cancelled `outline`, error, rejected or overdue `error`. Never colour alone.

## Actions on a record [K-02, K-03]
- Records are rows (`Item`) divided by `Divider`, edge to edge. A short overview shows at most 3 rows with "See all".
- Tapping a row opens the detail; the actions are there. The main one is the Button at the bottom.
- More than one secondary action: a "…" icon button in the Top Bar opens a Bottom Sheet listing them, the
  destructive one last. No swipe or long-press actions.

## Messages
| Situation | Use |
| --- | --- |
| Error of one field | `Field` with `Error Text`, under the field |
| The screen could not load | Alert, variant error, with "Try again" |
| Something just happened ("Expense sent") | Toast, success |
| An action failed | Toast, error, saying what to do |
| Information for the whole screen (rejected, read-only) | Alert |
| Nothing to show | Empty: icon, title, one sentence, the action that fills it |
| First loading | Skeleton in the shape of the content |
| A button that waits | Button `State=loading` |

## Forms
- Every control sits in a `Field` with a visible label. The placeholder only shows an example ("0.00", "anna@company.com").
- Optional fields say so in the description ("Optional. For example who was there.").
- The submit button stays enabled. Errors appear under the fields after it is pressed.
- The submit button sits at the bottom of the screen, above the keyboard, full width.
- Note the keyboard per field: email, numbers with decimals, phone. Next moves to the next field.
- After success: back to the previous screen and a success toast. After failure: keep what was typed, error toast.
- A form is a screen with Back in the Top Bar, not a modal.

## Destructive actions
- Prefer actions that can be undone: do it at once, then a toast with "Undo".
- If it cannot be undone, the app asks with the system dialog (draw a note, not a dialog) naming the action:
  "Delete expense?" with "Delete" and "Cancel".
- A destructive Button is `Variant=destructive` only when it is the confirming action; otherwise `outline`.

## States of every data screen
Draw these frames next to the default one, in the same layout:
- **Loading**: Skeletons where cards and rows will be.
- **Empty**: Empty with the action that fills it.
- **Error**: Alert error with "Try again" at the top of the content.
- **Worst case**: long names (two lines), large amounts, many rows, an empty optional value.

## Formatting [F-01…F-04]
- Amounts, numbers and dates in the project's language and currency. Default English and EUR: "€1,234.56", "87%",
  "Oct 28, 2026", a month in a chart "Oct". Relative time only as an addition: "3 days overdue · Oct 28, 2026".
- In a row the amount sits on the right, above the status Badge. On a detail the main amount is the big value.
- An empty optional value is "—" in the muted colour; the row stays.

## Charts [G-01, G-02]
- Comparing things or a few periods: Bar Chart. Many periods: Line Chart. Parts of a whole (at most five): Pie Chart
  donut. One value out of a maximum: Radial Chart. One or two numbers: text, not a chart.
- Every chart sits in a Chart Card whose description says the period and what is counted. One series has no legend.

## Copy [W-01…W-05]
- Sentence case. Buttons name the action: "Send for approval", "Withdraw", "Sign in". Never "OK", "Submit", "Yes".
- Top Bar titles: one to three words, the same as the row or button that led there.
- Direct and friendly, short sentences, no jargon, no exclamation marks.
- Errors say what happened and what to do: "Expenses did not load. Check your connection and try again." A field
  error says what to enter: "Enter an amount, for example 12.50."
- Empty states: a title that says what is missing ("No expenses yet"), one sentence, the action.
- Success toasts name what happened ("Expense sent for approval"). The same thing has the same name on every screen.
- Text a screen reader hears but nobody sees (Back, Close) is in English; the app translates it.
