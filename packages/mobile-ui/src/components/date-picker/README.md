# DatePicker and TimePicker

Form fields for a date, a range of dates and a time.

**Use it for** any date or time in a form.
**Do not use it for** showing free days all the time (Calendar) or a few fixed times (TimePresets).

```tsx
<DatePicker title="Date" value={date} onValueChange={setDate} />
<DatePicker title="Stay" mode="range" value={range} onValueChange={setRange} />
<TimePicker title="Time" value={time} onValueChange={setTime} />
```

DatePicker opens Calendar in a bottom sheet and accepts all its options. TimePicker uses the picker of the system: wheels on iOS, a clock on Android. The value of a time is text such as `"14:30"`. Seconds from Figma are left out because the system pickers do not have them.

Inside Field the label is taken from it.
