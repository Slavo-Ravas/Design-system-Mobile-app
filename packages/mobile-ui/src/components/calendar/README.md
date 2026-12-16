# Calendar

A month in which people choose a day or a range. `TimePresets` offers fixed times.

**Use it for** bookings, where seeing the days next to each other helps.
**Do not use it for** a form with a date field (DatePicker opens this in a sheet).

```tsx
<Calendar value={date} onValueChange={setDate} weekStartsOn={1} locale="sk" />
<Calendar mode="range" value={range} onValueChange={setRange} />
<TimePresets accessibilityLabel="Time" times={['9:00', '9:30']} value={time} onValueChange={setTime} />
```

`numberOfMonths` puts months **under each other**. Figma has them side by side, which does not fit a phone.

For a birthday turn on `monthAndYearSelector`. `isUnavailable` crosses days out, `extraText` adds a price under the number.

Dates are local days. The time in them is not used. The Persian calendar from Figma is not built.
