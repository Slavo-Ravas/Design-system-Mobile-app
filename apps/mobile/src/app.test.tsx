import { act, fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import Layout from './app/_layout';
import TabsLayout from './app/(tabs)/_layout';
import Expenses from './app/(tabs)/expenses';
import Overview from './app/(tabs)/index';
import Settings from './app/(tabs)/settings';
import CompareLayout from './app/compare/_layout';
import CompareButton from './app/compare/button';
import ExpenseDetail from './app/expense/[id]';
import NewExpense from './app/expense/new';
import SignIn from './app/sign-in';
import { fetchExpenses } from './features/expenses/api';
import { useSettings } from './features/settings/store';

jest.mock('expo-font', () => ({ useFonts: () => [true, null] }));

// The first screen compiles the whole app.
jest.setTimeout(30_000);

// The theme is not loaded in tests, so colors say they are missing.
beforeEach(() => void jest.spyOn(console, 'warn').mockImplementation(() => {}));

const routes = {
  _layout: Layout,
  'sign-in': SignIn,
  '(tabs)/_layout': TabsLayout,
  '(tabs)/index': Overview,
  '(tabs)/expenses': Expenses,
  '(tabs)/components': () => null,
  '(tabs)/settings': Settings,
  'expense/[id]': ExpenseDetail,
  'expense/new': NewExpense,
  'catalog/[name]': () => null,
  'compare/_layout': CompareLayout,
  'compare/button': CompareButton,
};

test('signing in checks the fields and then opens the overview', async () => {
  useSettings.setState({ email: null });
  await renderRouter(routes, { initialUrl: '/' });
  await fireEvent.press(await screen.findByRole('button', { name: 'Sign in' }));
  expect(await screen.findByText(/Enter an email/)).toBeOnTheScreen();
  await fireEvent.changeText(screen.getByLabelText('Email'), 'anna@company.com');
  await fireEvent.changeText(screen.getByLabelText('Password'), 'made-up-password');
  await fireEvent.press(screen.getByRole('button', { name: 'Sign in' }));
  expect(await screen.findByText('Waiting for approval', {}, { timeout: 4000 })).toBeOnTheScreen();
  expect(useSettings.getState().email).toBe('anna@company.com');
});

test('a pending expense can be withdrawn and returned', async () => {
  useSettings.setState({ email: 'anna@company.com' });
  await renderRouter(routes, { initialUrl: '/expense/1' });
  await fireEvent.press(await screen.findByRole('button', { name: 'Withdraw' }));
  expect(await screen.findByText('Expense withdrawn')).toBeOnTheScreen();
  await fireEvent.press(screen.getByRole('button', { name: 'Undo' }));
  await act(() => jest.advanceTimersByTimeAsync(1000));
  const all = fetchExpenses();
  await act(() => jest.advanceTimersByTimeAsync(1000));
  expect((await all).some((expense) => expense.id === '1')).toBe(true);
});

test('a new expense needs a name, an amount and a category', async () => {
  useSettings.setState({ email: 'anna@company.com' });
  await renderRouter(routes, { initialUrl: '/expense/new' });
  await fireEvent.press(await screen.findByRole('button', { name: 'Send for approval' }));
  expect(await screen.findByText('Choose a category.')).toBeOnTheScreen();
  expect(screen.getByText(/Enter an amount/)).toBeOnTheScreen();
});

test('the compare screens open without signing in, for measuring against Figma', async () => {
  useSettings.setState({ email: null });
  await renderRouter(routes, { initialUrl: '/compare/button' });
  expect(screen).toHavePathname('/compare/button');
  expect((await screen.findAllByRole('button', { name: 'Button' })).length).toBeGreaterThan(5);
});
