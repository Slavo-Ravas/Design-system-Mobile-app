import { useDemo } from '../settings/store';

export const categories = ['Travel', 'Food', 'Equipment', 'Education'] as const;
export const statuses = ['pending', 'approved', 'rejected'] as const;
export type Category = (typeof categories)[number];
export type Status = (typeof statuses)[number];

export type Expense = {
  id: string;
  title: string;
  amount: number;
  category: Category;
  status: Status;
  /** Milliseconds, so the list sorts easily. */
  date: number;
  note?: string;
};
export type NewExpense = Pick<Expense, 'title' | 'amount' | 'category' | 'date' | 'note'>;

const DAY = 86_400_000;
const sample: [string, number, Category, Status, number, string?][] = [
  ['Train to Prague', 38.5, 'Travel', 'pending', 1],
  ['Lunch with a client', 64.2, 'Food', 'pending', 2, 'Four people.'],
  ['USB-C monitor', 289, 'Equipment', 'approved', 5],
  ['Taxi from the airport', 24.9, 'Travel', 'approved', 8],
  ['Design conference', 420, 'Education', 'approved', 14, 'Ticket for two days, early price.'],
  ['Team breakfast', 47.8, 'Food', 'rejected', 17, 'The receipt is missing.'],
  ['Mechanical keyboard', 129, 'Equipment', 'approved', 26],
  ['Hotel in Vienna', 212, 'Travel', 'approved', 35],
  ['Online course', 89, 'Education', 'approved', 42],
  ['Dinner in Vienna', 52.4, 'Food', 'approved', 36],
  ['Flight to London', 176.3, 'Travel', 'approved', 63],
  ['Headphones', 199, 'Equipment', 'rejected', 71, 'Above the yearly limit.'],
  ['Books on typography', 58.6, 'Education', 'approved', 80],
  ['Parking', 12, 'Travel', 'approved', 95],
  ['Laptop stand', 45, 'Equipment', 'approved', 101],
  ['Workshop snacks', 33.1, 'Food', 'approved', 118],
];
let expenses: Expense[] = sample.map(([title, amount, category, status, days, note], index) => ({
  id: String(index + 1),
  title,
  amount,
  category,
  status,
  date: Date.now() - days * DAY,
  note,
}));
let lastId = expenses.length;

/** Pretends to be a server. Replace these functions with real requests, the screens stay the same. */
async function answer<T>(work: () => T): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, process.env.NODE_ENV === 'test' ? 0 : 700));
  if (useDemo.getState().failing) throw new Error('No connection');
  return work();
}

export const fetchExpenses = () => answer(() => [...expenses].sort((a, b) => b.date - a.date));

export const addExpense = (expense: NewExpense) =>
  answer(() => {
    lastId += 1;
    expenses = [...expenses, { ...expense, id: String(lastId), status: 'pending' }];
  });

export const removeExpense = (id: string) => answer(() => void (expenses = expenses.filter((expense) => expense.id !== id)));

export const restoreExpense = (expense: Expense) => answer(() => void (expenses = [...expenses, expense]));
