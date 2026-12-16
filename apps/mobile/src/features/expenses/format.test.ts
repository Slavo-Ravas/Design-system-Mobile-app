import { byMonth, parseAmount } from './format';

test('reads an amount with a comma or a dot', () => {
  expect(parseAmount('12,50')).toBe(12.5);
  expect(parseAmount(' 12.5 ')).toBe(12.5);
  expect(parseAmount('abc')).toBeNaN();
  expect(parseAmount('1.234')).toBeNaN();
});

test('adds up months, also across a year', () => {
  const items = [
    { amount: 10, date: new Date(2026, 0, 5).getTime() },
    { amount: 5, date: new Date(2025, 11, 31).getTime() },
    { amount: 7, date: new Date(2025, 0, 5).getTime() },
  ];
  expect(byMonth(items, 2, new Date(2026, 0, 20))).toEqual([
    { label: 'Dec', values: [5] },
    { label: 'Jan', values: [10] },
  ]);
});
