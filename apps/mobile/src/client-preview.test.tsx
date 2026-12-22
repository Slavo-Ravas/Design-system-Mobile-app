// The build a client gets (src/lib/audience.ts): only the prototypes that are ready, nothing of the sample app.
import { Text } from '@vacuumlabs/mobile-ui';
import { act, fireEvent, screen } from '@testing-library/react-native';
import { type Href, Stack } from 'expo-router';
import { renderRouter } from 'expo-router/testing-library';
import { View } from 'react-native';

import Layout from './app/_layout';
import Prototypes from './app/prototypes';
import { useSettings } from './features/settings/store';
import { a11yProblems } from './lib/a11y-check';
import { PrototypeTools } from './lib/prototype-tools';

jest.mock('expo-font', () => ({ useFonts: () => [true, null] }));
jest.mock('./lib/audience', () => ({ isClientPreview: true }));
jest.mock('./features/prototypes', () => ({
  prototypes: [
    { name: 'trip', title: 'Trip report', description: 'Report a trip.', start: '/trip', ready: true },
    { name: 'budget', title: 'Budget', description: 'Not finished.', start: '/budget/states', ready: false },
  ],
}));
jest.setTimeout(60_000);
beforeEach(() => void jest.spyOn(console, 'warn').mockImplementation(() => {}));

const hidden = { includeHiddenElements: true };
const Sample = () => <Text>Sample app</Text>;
const routes = {
  _layout: Layout,
  prototypes: Prototypes,
  '(tabs)/index': Sample,
  'sign-in': Sample,
  'compare/_layout': () => <Sample />,
  'compare/button': Sample,
  'expense/new': Sample,
  'expense/[id]': Sample,
  'catalog/[name]': Sample,
  'trip/_layout': () => (
    <View style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false }} />
      <PrototypeTools name="trip" states={[{ title: 'Trips · Empty', description: '', href: '/trip' as Href }]} />
    </View>
  ),
  'trip/index': () => <Text>Trips</Text>,
};

test.each(['/', '/sign-in', '/compare/button', '/catalog/button', '/expense/1'])('%s opens the list of prototypes', async (url) => {
  for (const email of [null, 'anna@company.com']) {
    useSettings.setState({ email });
    const view = await renderRouter(routes, { initialUrl: url });
    expect(await screen.findByText('Trip report')).toBeTruthy();
    expect(screen).toHavePathname('/prototypes');
    expect(screen.queryByText('Sample app', hidden)).toBeNull();
    await view.unmount();
  }
});

test('the list has only what is ready, and a prototype leads back to it without the tools', async () => {
  await renderRouter(routes, { initialUrl: '/' });
  expect(await screen.findByText('Trip report')).toBeTruthy();
  expect(screen.queryByText('Budget')).toBeNull();
  expect(a11yProblems()).toEqual([]);
  await act(async () => fireEvent.press(screen.getByText('Trip report')));
  expect(screen).toHavePathname('/trip');
  expect(screen.queryByLabelText('Prototype: variants and states', hidden)).toBeNull();
  await act(async () => fireEvent.press(screen.getByLabelText('All prototypes', hidden)));
  expect(screen).toHavePathname('/prototypes');
});

test('a prototype that is ready starts on a real screen and says what it is', () => {
  const { prototypes } = jest.requireActual<typeof import('./features/prototypes')>('./features/prototypes');
  const wrong = prototypes.filter(({ ready, start, description }) => ready && (String(start).endsWith('/states') || !description));
  expect(wrong).toEqual([]);
});
