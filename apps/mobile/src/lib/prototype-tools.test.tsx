import { MobileUIProvider, Text } from '@vacuumlabs/mobile-ui';
import { act, fireEvent, screen } from '@testing-library/react-native';
import { type Href, Stack, useLocalSearchParams } from 'expo-router';
import { renderRouter } from 'expo-router/testing-library';
import { View } from 'react-native';

import { a11yProblems } from './a11y-check';
import { type PrototypeState, PrototypeTools } from './prototype-tools';

jest.setTimeout(30_000);
// A screen pushed onto the stack stays hidden from queries until its transition ends, which the test doesn't run.
const hidden = { includeHiddenElements: true };
const OPEN = 'Prototype: variants and states';

const states: PrototypeState[] = [{ title: 'Other · Default', description: 'Another screen.', href: '/trip/other' as Href }];

function Layout() {
  return (
    <MobileUIProvider>
      <View style={{ flex: 1 }}>
        <Stack screenOptions={{ headerShown: false }} />
        <PrototypeTools name="trip" states={states} variantScreens={['/trip']} />
      </View>
    </MobileUIProvider>
  );
}

function List() {
  const { variant = 'a' } = useLocalSearchParams<{ variant?: string }>();
  return <Text>Variant {variant}</Text>;
}

function Other() {
  return <Text>Other</Text>;
}

function States() {
  return <Text>Every state</Text>;
}

const routes = { 'trip/_layout': Layout, 'trip/index': List, 'trip/other': Other, 'trip/states': States };

test('one button opens the sheet with the variant switch and the states', async () => {
  await renderRouter(routes, { initialUrl: '/trip' });
  expect(await screen.findByText('Variant a')).toBeTruthy();
  await act(async () => fireEvent.press(screen.getByLabelText(OPEN)));
  expect(a11yProblems()).toEqual([]);
  await act(async () => fireEvent.press(screen.getByLabelText('Variant B', hidden)));
  expect(screen.queryAllByText('Variant b', hidden)).toHaveLength(1);
  await act(async () => fireEvent.press(screen.getByText('Other · Default', hidden)));
  expect(screen).toHavePathname('/trip/other');
  expect(screen.queryAllByText('Other', hidden)).toHaveLength(1);
});

test('a screen without variants lists only the states', async () => {
  await renderRouter(routes, { initialUrl: '/trip/other' });
  await act(async () => fireEvent.press(screen.getByLabelText(OPEN, hidden)));
  expect(screen.queryByLabelText('Variant B', hidden)).toBeNull();
  expect(screen.getAllByText('Other · Default', hidden)).toHaveLength(1);
});

test('the states screen has no button', async () => {
  await renderRouter(routes, { initialUrl: '/trip/states' });
  expect(screen.queryAllByText('Every state', hidden)).toHaveLength(1);
  expect(screen.queryByLabelText(OPEN, hidden)).toBeNull();
});
