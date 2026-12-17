---
name: Calendar
import: "import { Calendar, TimePresets } from '@vacuumlabs/mobile-ui'"
group: Content
figma-node: "17179:197284"
aliases: month, booking, availability, date range, time slots
spec-version: 3
---

# Calendar

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
A month in which people choose a day or a range. `TimePresets` offers fixed times.

## When to use
- Bookings, where seeing the days next to each other helps.
- `TimePresets`: free times of the chosen day.

## When NOT to use
- A date in a form → `DatePicker`, which opens this in a sheet.
- A time people choose freely → `TimePicker`.

## Anatomy
Arrows with the name of the month, names of days, six weeks. `TimePresets`: a grid of times.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `onValueChange` | `(value: Date) => void \| (value: DateRange) => void` | required | none | Gets the same shape as `value` |
| `mode` | `'single' \| 'range'` | `'single'` | Type | |
| `value` | `Date \| DateRange` | none | none | A `Date`, or `{ from, to }` with `mode="range"` |
| `defaultMonth` | `Date` | none | none | Month shown first. By default the one with the value, or the current one. |
| `numberOfMonths` | `1 \| 2 \| 3` | `1` | Type=range-calendar-3-columns | Months under each other. |
| `min` | `Date` | none | none | The first day that can be chosen |
| `max` | `Date` | none | none | The last day that can be chosen |
| `isUnavailable` | `(date: Date) => boolean` | none | none | Days that cannot be chosen, such as booked ones. They are crossed out. |
| `extraText` | `(date: Date) => string \| undefined` | none | none | A short second line in a day, such as a price. |
| `monthAndYearSelector` | `boolean` | `false` | Type=month-and-year-selector | Choose the month and the year from a list. Good for distant dates such as a birthday. |
| `showWeekNumbers` | `boolean` | `false` | none | |
| `weekStartsOn` | `0 \| 1 \| 6` | `0` | none | 0 is Sunday, 1 Monday, 6 Saturday. |
| `locale` | `string` | `'en'` | none | Language of month and day names, for example `sk`. |
| `previousLabel` | `string` | `'Previous month'` | none | Read by screen readers. Translate it |
| `nextLabel` | `string` | `'Next month'` | none | Read by screen readers. Translate it |
| `monthLabel` | `string` | `'Month'` | none | Translate it |
| `yearLabel` | `string` | `'Year'` | none | Translate it |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of mode: single, range.

| Value | Meaning | Figma value |
|---|---|---|
| `single` | One day. | none |
| `range` | The first and the last day. | `range-calendar`, `range-calendar-3-columns` |

Allowed values of numberOfMonths: 1, 2, 3.

| Value | Meaning | Figma value |
|---|---|---|
| `1` | One month. The usual choice. | none |
| `2` | Two months under each other. | none |
| `3` | Three months under each other. | `range-calendar-3-columns` |

Allowed values of weekStartsOn: 0, 1, 6.

| Value | Meaning |
|---|---|
| `0` | Sunday. |
| `1` | Monday. |
| `6` | Saturday. |

Allowed values of Figma Type: month-and-year-selector, basic, range-calendar, range-calendar-3-columns, persian.

| Figma value | In code |
|---|---|
| `month-and-year-selector` | `monthAndYearSelector`. |
| `basic` | No prop. |
| `range-calendar` | `mode="range"`. |
| `range-calendar-3-columns` | `mode="range"` with `numberOfMonths={3}`, under each other. |
| `persian` | Not built. |

Allowed values of Figma Mobile: false, true.

| Figma value | In code |
|---|---|
| `false` | The wide version for browsers, not built. |
| `true` | How it looks in the app. |

Do NOT use: `selected`, `onSelect`, `month`, `disabled`, `minDate`, `"multiple"` — they don't exist.

`TimePresets`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `times` | `string[]` | required | none | Times to choose from, for example `9:00`. |
| `onValueChange` | `(value: string) => void` | required | none | Gets the pressed time |
| `accessibilityLabel` | `string` | required | none | What the times are for |
| `unavailable` | `string[]` | `[]` | none | Times that are taken. |
| `value` | `string` | none | none | The chosen time |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of Figma State: default, hover, selected.

| Figma value | In code |
|---|---|
| `default` | No prop. |
| `hover` | Does not exist on a phone. |
| `selected` | The time in `value`. |

## Invalid combinations
- A `Date` in `value` with `mode="range"` — MUST NOT be used together: a range is `{ from, to }`. Checked by: manual (review by hand).
- `numberOfMonths` above 1 with `monthAndYearSelector` — MUST NOT be used together: only the first month gets the selectors. Checked by: manual (review by hand).

## Behavior
- In a range the first press is the start, the second the end. A third press, or one before the start, starts again.
- `isUnavailable` crosses days out. A range can still go over them, so check it in the app.
- Dates are local days. The time in them is not used.
- `monthAndYearSelector` uses `Select`, which needs `MobileUIProvider`.

## Touch
- A day is a circle of 32 in an area 40 high. This is an accepted exception from 48, so a month fits a phone.
- Times are at least 48 high.

## Accessibility
- MUST name `TimePresets` with `accessibilityLabel`. Checked by: automated (TypeScript, in `npm run check`).
- MUST pass `locale`, so the names of days are read in the language of the app. Checked by: manual (review by hand).
- Screen readers read the whole date, its `extraText` and whether it is selected or cannot be chosen.

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Double tap (VoiceOver, TalkBack) | On a day: chooses it. On the arrows: shows the previous or next month. On a time preset: chooses it. |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and chooses that day or preset. The component adds no keys of its own. |

## Tokens used
Made from the code by `npm run build:docs`. Names are paths in [tokens.json](../../../tokens/tokens.json) (W3C DTCG); every token with its values is in [tokens.md](../../../docs/tokens.md).

| Token | Class in code | Purpose |
|---|---|---|
| `color.background` | `bg-background` | Canvas of a screen and of the bars, sheets and tables that sit on it. |
| `color.primary` | `bg-primary`, `border-primary` | The one main action and the chosen state: default Button, Floating Button, checked Checkbox, Radio and Switch, active tab, border of a focused field. |
| `color.primary-foreground` | `text-primary-foreground` | Text and icons on a primary fill. |
| `color.muted-foreground` | `text-muted-foreground` | Supporting text: descriptions, help text, placeholders, dates, inactive tabs. |
| `color.accent` | `bg-accent` | Pressed or picked state of rows, chips, toggles and days, and the Skeleton. |
| `color.border` | `border-border` | Dividing lines and outlines of things that are not form controls: Divider, Card, Table, Accordion, bars. |
| `color.input` | `border-input` | Outline of form controls and of the outline Button. |
| `color.field` | `bg-field` | Background inside form controls and the outline Button. |
| `text.xs` | `text-xs` | Badges, tab labels under icons, raised field labels, captions in charts. |
| `text.sm` | `text-sm` | Default interface text: labels, buttons, fields, list rows, help text. |
| `radius.md` | `rounded-md` | Default controls: buttons, fields, toggles, toasts, images, Skeleton. |
| `radius.lg` | `rounded-lg` | Boxes: Tabs, boxed Radio and Switch rows, Calendar, Chart Card, Code block. |
| `shadow.sm` | `shadow-sm` | Slightly raised surfaces: Card, Calendar, active tab, Slider thumb. |
| `size.control` | `min-h-control` | Smallest visible height of fields, selects and medium text buttons. |

## Content
- `extraText`: at most about five characters, such as "45 €".

## Examples
### Correct
```tsx
<Calendar value={date} onValueChange={setDate} min={today} isUnavailable={isBooked} weekStartsOn={1} locale="sk" />
<Calendar mode="range" value={range} onValueChange={setRange} />
<TimePresets accessibilityLabel="Time of the visit" times={['9:00', '9:30']} unavailable={['9:00']} value={time} onValueChange={setTime} />
```
### Incorrect
```tsx
<Calendar selected={date} onSelect={setDate} />     // WHY: that is the web; use value and onValueChange
```

## Agent rules
- MUST take `weekStartsOn` and `locale` from the app, not from the defaults. Checked by: manual (review by hand).
- SHOULD show the chosen date in words near the button that confirms it. Checked by: manual (review by hand).

## Related
Use instead:
- Use DatePicker instead when the date is one field of a form.
- Use TimePicker instead when any time can be chosen.

Not in this system: `RangeCalendar`, `MonthPicker`, `TimeSlots` — use `Calendar` with `mode="range"`, and `TimePresets`.
