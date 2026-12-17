---
name: DatePicker
import: "import { DatePicker, TimePicker } from '@vacuumlabs/mobile-ui'"
group: Forms
figma-node: "334:4051"
aliases: date field, date input, date range, birthday, time field
spec-version: 3
---

# DatePicker

> Part of `@vacuumlabs/mobile-ui`. Only the components in the [component index](../../../docs/components.md) exist: for any other name, such as `AlertBanner`, say first that it is not in this system, then suggest one that is. Tokens for colour, size and radius: [tokens.md](../../../docs/tokens.md). The same spec as data: [components.json](../../../docs/components.json).

## Purpose
A date or a range of dates in a form. `TimePicker` does the same for a time.

## When to use
- A date of an expense, a birthday, a period of a report.
- `TimePicker`: a time people choose freely, such as a reminder.

## When NOT to use
- Booking, where seeing the free days helps → `Calendar`.
- A time from a few offered ones → `TimePresets`.

## Anatomy
A box with the date and an icon. A press opens a sheet with a `Calendar`. `TimePicker` has no icon.

## Variants & props
Variants: none.

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `onValueChange` | `(value: Date) => void \| (value: DateRange) => void` | required | none | Gets the same shape as `value` |
| `mode` | `'single' \| 'range'` | `'single'` | none | One day, or two ends |
| `value` | `Date \| DateRange` | none | none | A `Date`, or `{ from, to }` with `mode="range"` |
| `defaultMonth` | `Date` | none | none | Month shown first. By default the one with the value, or the current one. |
| `numberOfMonths` | `1 \| 2 \| 3` | `1` | none | Months under each other. |
| `min` | `Date` | none | none | |
| `max` | `Date` | none | none | |
| `isUnavailable` | `(date: Date) => boolean` | none | none | Days that cannot be chosen, such as booked ones. They are crossed out. |
| `extraText` | `(date: Date) => string \| undefined` | none | none | A short second line in a day, such as a price. |
| `monthAndYearSelector` | `boolean` | `false` | none | Choose the month and the year from a list. Good for distant dates such as a birthday. |
| `showWeekNumbers` | `boolean` | `false` | none | |
| `weekStartsOn` | `0 \| 1 \| 6` | `0` | none | 0 is Sunday, 1 Monday, 6 Saturday. |
| `locale` | `string` | `'en'` | none | Language of month and day names, for example `sk`. |
| `placeholder` | `string` | `'Pick a date'` | none | Translate it |
| `iconPosition` | `'left' \| 'right'` | `'left'` | Type | |
| `disabled` | `boolean` | none | State=disabled | |
| `error` | `boolean` | none | none | Only the look. Inside a `Field` it is set by `errorText` |
| `title` | `string` | none | none | Heading of the sheet. In a `Field` its label is used |
| `formatDate` | `(date: Date) => string` | none | none | How the date is written in the box. By default short, in `locale` |
| `previousLabel` | `string` | `'Previous month'` | none | Read by screen readers. Translate them. |
| `nextLabel` | `string` | `'Next month'` | none | |
| `monthLabel` | `string` | `'Month'` | none | |
| `yearLabel` | `string` | `'Year'` | none | |
| `accessibilityLabel` | `string` | none | none | |
| `accessibilityHint` | `string` | none | none | |
| `doneLabel` | `string` | `'Done'` | none | Only for a range. Translate it |
| `closeLabel` | `string` | `'Close'` | none | Read by screen readers. Translate it |
| `className` | `string` | none | none | Position in the layout only |

Props such as `min`, `max`, `locale` and `weekStartsOn` are explained in [Calendar](../calendar/README.md).

Allowed values of mode: single, range.
- `single` — one day.
- `range` — the first and the last day.

Allowed values of iconPosition: left, right.
- `left` — the icon before the date.
- `right` — the icon at the end of the box.

Allowed values of numberOfMonths: 1, 2, 3.
- `1` — one month. The usual choice.
- `2` — two months under each other.
- `3` — three months under each other.

Allowed values of weekStartsOn: 0, 1, 6.
- `0` — Sunday.
- `1` — Monday.
- `6` — Saturday.

Allowed values of Figma Type: icon-left, icon-right.
- `icon-left` — `iconPosition="left"`.
- `icon-right` — `iconPosition="right"`.

Allowed values of Figma State: default, active, disabled, pressed.
- `default` — no prop.
- `active` — no prop, while its sheet is open.
- `disabled` — the `disabled` prop.
- `pressed` — no prop, the code handles it.

Do NOT use: `date`, `onChange`, `minDate`, `maxDate`, `format` — they don't exist.

`TimePicker`

| Prop | Type | Default | Figma | Notes |
|---|---|---|---|---|
| `onValueChange` | `(value: string) => void` | required | none | Gets the same format as `value` |
| `placeholder` | `string` | `'Pick a time'` | none | Translate it |
| `disabled` | `boolean` | none | State=disabled | |
| `error` | `boolean` | none | none | Only the look. Inside a `Field` it is set by `errorText` |
| `value` | `string` | none | none | 24 hours, for example `14:30` |
| `title` | `string` | none | none | Heading of the sheet on iOS. In a `Field` its label is used |
| `is24Hour` | `boolean` | `true` | none | How the time is written and chosen |
| `minuteInterval` | `1 \| 5 \| 10 \| 15 \| 30` | `1` | none | Minutes that can be chosen |
| `accessibilityLabel` | `string` | none | none | |
| `accessibilityHint` | `string` | none | none | |
| `doneLabel` | `string` | `'Done'` | none | Translate it |
| `closeLabel` | `string` | `'Close'` | none | Read by screen readers. Translate it |
| `className` | `string` | none | none | Position in the layout only |

Allowed values of minuteInterval: 1, 5, 10, 15, 30.
- `1` — every minute.
- `5` — every five minutes.
- `10` — every ten minutes.
- `15` — every quarter.
- `30` — every half hour.

Allowed values of Figma State: default, hover, focus, disabled.
- `default` — no prop.
- `hover` — does not exist on a phone.
- `focus` — no prop, the code handles it.
- `disabled` — the `disabled` prop.

## Invalid combinations
- A `Date` in `value` with `mode="range"` — MUST NOT be used together: a range is `{ from, to }`.

## Behavior
- `DatePicker` is the same on iOS and Android. `TimePicker` shows wheels in a sheet on iOS and the system dialog on Android.
- One day: choosing it closes the sheet. A range: every tap changes the value, and Done closes the sheet once both ends are chosen.
- `TimePicker` on iOS changes the value only with Done.
- With `minuteInterval` the wheels on iOS offer only those minutes. The clock on Android moves to the nearest one.
- Dates are local days. The time in them is not used.
- They need `MobileUIProvider`. They may open from a `BottomSheet`.

## Touch
- The box is at least 48 high.

## Accessibility
- MUST have a `Field` with a `label` around it, or its own `accessibilityLabel`. Checked by: screen-reader check `scripts/a11y-check.mjs` and review (by hand).
- MUST translate `doneLabel` and `closeLabel`. Checked by: review (by hand).

## Keyboard and system input
| Key or input | What it does |
|---|---|
| Double tap (VoiceOver, TalkBack) | Closes the keyboard and opens the calendar in a sheet (`DatePicker`), or the time wheels (`TimePicker`: a sheet on iOS, the system dialog on Android). |
| Double tap a day | Chooses it and closes the sheet. With `mode="range"` the first day starts the range, the second ends it, and Done (`doneLabel`) closes the sheet. |
| Swipe up or down on a time wheel (VoiceOver), then Done | Changes the hour or minute; Done saves the time and closes the sheet. |
| Android Back, VoiceOver escape (two-finger Z), drag down, tap outside | Closes the sheet. A time not confirmed with Done is not saved. |
| Tab, then Space or Enter (hardware keyboard: iOS Full Keyboard Access, Android) | The system moves the focus to it and opens the picker. The component adds no keys of its own. |

## Content
- The label names the date: "Date of the expense". The placeholder says what to do.

## Examples
### Correct
```tsx
<Field label="Date">
  <DatePicker title="Date" value={date} onValueChange={setDate} max={today} weekStartsOn={1} locale="sk" />
</Field>
<Field label="Birthday">
  <DatePicker title="Birthday" monthAndYearSelector value={birthday} onValueChange={setBirthday} />
</Field>
<Field label="Reminder">
  <TimePicker title="Reminder" minuteInterval={15} value={time} onValueChange={setTime} />
</Field>
```
### Incorrect
```tsx
<Input placeholder="DD.MM.YYYY" />                  // WHY: people make mistakes in the format
<TimePicker value={new Date()} />                   // WHY: the value is a text such as "14:30"
```

## Agent rules
- MUST set `min` or `max` when some dates make no sense, such as a future birthday. Checked by: review (by hand).
- SHOULD turn on `monthAndYearSelector` for dates years away. Checked by: review (by hand).
- SHOULD pass `locale` and `weekStartsOn` from the settings of the app. Checked by: review (by hand).

## Related
Use instead:
- Use Calendar instead when the month has to stay visible on the screen.
- Use TimePresets instead when only some times are free.

Not in this system: `DateInput`, `DateTimePicker`, `DateRangePicker`, `TimeInput`, `DateField`, `DatePickerInput`, `TimeField` — use `DatePicker` with `mode="range"`, and `TimePicker` next to it for a time.

Works with: `Field`, `Calendar`.
