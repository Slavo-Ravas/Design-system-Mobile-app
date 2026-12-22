// Every screen of the sample app and every catalog screen of the library, checked for what VoiceOver and TalkBack get
// (src/lib/a11y-check.ts). A new screen is added here. Touch size, contrast and reading order are checked on a device.
import { render, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import Layout from './app/_layout';
import TabsLayout from './app/(tabs)/_layout';
import Components from './app/(tabs)/components';
import Expenses from './app/(tabs)/expenses';
import Overview from './app/(tabs)/index';
import Settings from './app/(tabs)/settings';
import ExpenseDetail from './app/expense/[id]';
import NewExpense from './app/expense/new';
import Prototypes from './app/prototypes';
import SignIn from './app/sign-in';
import { a11yProblems } from './lib/a11y-check';
import { catalog } from './lib/catalog';
import { useSettings } from './features/settings/store';

jest.mock('expo-font', () => ({ useFonts: () => [true, null] }));
// The first screen compiles the whole app; under a full test run that can take a while.
jest.setTimeout(60_000);
beforeEach(() => void jest.spyOn(console, 'warn').mockImplementation(() => {}));

const routes = {
  _layout: Layout,
  'sign-in': SignIn,
  '(tabs)/_layout': TabsLayout,
  '(tabs)/index': Overview,
  '(tabs)/expenses': Expenses,
  '(tabs)/components': Components,
  '(tabs)/settings': Settings,
  'expense/[id]': ExpenseDetail,
  'expense/new': NewExpense,
  prototypes: Prototypes,
};

/** The URL and a text that is there once the screen has loaded. */
const screens: [string, string, string | null][] = [
  ['sign-in', '/sign-in', null],
  ['overview', '/', 'Waiting for approval'],
  ['expenses', '/expenses', 'Train to Prague'],
  ['library', '/components', 'Button'],
  ['settings', '/settings', 'Dark mode'],
  ['expense detail', '/expense/1', 'What for'],
  ['new expense', '/expense/new', 'Send for approval'],
  ['prototypes', '/prototypes', 'Prototypes'],
];

test.each(screens)('%s screen', async (_, url, loaded) => {
  useSettings.setState({ email: url === '/sign-in' ? null : 'anna@company.com' });
  await renderRouter(routes, { initialUrl: url });
  if (loaded) await screen.findByText(loaded, {}, { timeout: 10_000 });
  else await screen.findByRole('button', { name: 'Sign in' });
  expect(a11yProblems()).toEqual([]);
});

test.each(catalog.flatMap((group) => group.screens).map((item) => [item.title, item.component] as const))('library: %s', async (_, Catalog) => {
  await render(<Catalog />);
  expect(a11yProblems()).toEqual([]);
});
