export type WeekStart = 0 | 1 | 6;

export const addDays = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
export const addMonths = (date: Date, months: number) => new Date(date.getFullYear(), date.getMonth() + months, 1);
/** A number such as 20250131. Compares days without their time. */
export const dayKey = (date: Date) => date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();

/** Weeks of a month, filled up with days of the months around it. */
export function monthWeeks(month: Date, weekStartsOn: WeekStart, rows?: number) {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const lead = (first.getDay() - weekStartsOn + 7) % 7;
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const start = addDays(first, -lead);
  return Array.from({ length: rows ?? Math.ceil((lead + days) / 7) }, (_, week) =>
    Array.from({ length: 7 }, (_unused, day) => addDays(start, week * 7 + day)),
  );
}

/** ISO week number of the week that the given day belongs to. */
export function weekNumber(date: Date) {
  // In ISO the Thursday decides which year a week belongs to.
  const thursday = addDays(date, 3 - ((date.getDay() + 6) % 7));
  const firstThursday = new Date(thursday.getFullYear(), 0, 4);
  const start = addDays(firstThursday, 3 - ((firstThursday.getDay() + 6) % 7));
  return 1 + Math.round((thursday.getTime() - start.getTime()) / (7 * 24 * 60 * 60 * 1000));
}
