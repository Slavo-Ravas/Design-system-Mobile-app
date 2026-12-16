import { fireEvent, render, screen } from '@testing-library/react-native';

import { BrandIcon, brandIconNames } from './brand';
import { cryptoIconNames } from './crypto';
import { Flag, flagNames } from './flag';
import { paymentIconNames } from './payment';
import { StoreBadge, storeNames } from './store';

test('every picture from Figma is there', () => {
  expect([flagNames, paymentIconNames, cryptoIconNames, brandIconNames, storeNames].map((names) => names.length)).toEqual([260, 42, 463, 69, 9]);
  expect(flagNames).toContain('Slovakia');
});

test('is read only when it has a name', async () => {
  await render(<Flag name="Slovakia" accessibilityLabel="Slovakia" />);
  expect(screen.getByLabelText('Slovakia')).toBeOnTheScreen();
  await screen.rerender(<BrandIcon name="Google" colors="neutral" />);
  expect(screen.queryByRole('image')).toBeNull();
});

test('a store badge opens the store', async () => {
  const onPress = jest.fn();
  await render(<StoreBadge store="App Store" onPress={onPress} />);
  await fireEvent.press(screen.getByRole('link', { name: 'Get it on App Store' }));
  expect(onPress).toHaveBeenCalled();
});
