const money = new Intl.NumberFormat('en', { style: 'currency', currency: 'EUR' });
const day = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric' });
const month = new Intl.DateTimeFormat('en', { month: 'short' });

export const formatMoney = (value: number) => money.format(value);
export const formatDate = (value: number) => day.format(value);

/** Accepts "12,50" and "12.50". Anything else is not a number. */
export const parseAmount = (text: string) => (/^\d+([.,]\d{1,2})?$/.test(text.trim()) ? Number(text.trim().replace(',', '.')) : NaN);

type Spent = { amount: number; date: number };
const sum = (items: Spent[]) => items.reduce((total, item) => total + item.amount, 0);
const sameMonth = (value: number, other: Date) => new Date(value).getMonth() === other.getMonth() && new Date(value).getFullYear() === other.getFullYear();

/** Totals of the last months, the current one at the end. */
export function byMonth(items: Spent[], count = 5, now = new Date()) {
  return Array.from({ length: count }, (_, index) => {
    const start = new Date(now.getFullYear(), now.getMonth() - (count - 1 - index), 1);
    return { label: month.format(start), values: [Math.round(sum(items.filter((item) => sameMonth(item.date, start))))] };
  });
}
