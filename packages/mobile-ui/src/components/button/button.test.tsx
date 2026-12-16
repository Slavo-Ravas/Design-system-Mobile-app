import { fireEvent, render, screen } from '@testing-library/react-native';
import { Trash2 } from 'lucide-react-native';

import { Button } from './button';

test('is announced as a button with its text and reacts to a press', async () => {
  const onPress = jest.fn();
  await render(<Button buttonText="Save" onPress={onPress} />);
  await fireEvent.press(screen.getByRole('button', { name: 'Save' }));
  expect(onPress).toHaveBeenCalledTimes(1);
});

test('ignores presses and says so when disabled', async () => {
  const onPress = jest.fn();
  await render(<Button buttonText="Save" disabled onPress={onPress} />);
  const button = screen.getByRole('button', { name: 'Save' });
  await fireEvent.press(button);
  expect(onPress).not.toHaveBeenCalled();
  expect(button).toBeDisabled();
  expect(button).not.toBeBusy();
});

test('keeps its name, is busy and ignores presses while loading', async () => {
  const onPress = jest.fn();
  await render(<Button buttonText="Save" loading onPress={onPress} />);
  const button = screen.getByRole('button', { name: 'Save' });
  await fireEvent.press(button);
  expect(onPress).not.toHaveBeenCalled();
  expect(button).toBeBusy();
});

test('an icon button is announced by its label', async () => {
  await render(<Button version="icon" leftIcon={Trash2} accessibilityLabel="Delete" />);
  expect(screen.getByRole('button', { name: 'Delete' })).toBeOnTheScreen();
});

test.each([
  ['large', 'text', 56],
  ['medium', 'text', 48],
  ['small', 'text', 32],
  ['large', 'icon', 40],
  ['medium', 'icon', 36],
  ['small', 'icon', 32],
] as const)('%s %s button can be touched on at least 48 points', async (size, version, height) => {
  await render(
    version === 'icon' ? (
      <Button version="icon" size={size} leftIcon={Trash2} accessibilityLabel="Delete" />
    ) : (
      <Button size={size} buttonText="Delete" />
    ),
  );
  const { hitSlop } = screen.getByRole('button').props as { hitSlop: number };
  expect(height + 2 * hitSlop).toBeGreaterThanOrEqual(48);
});

test('reports focus to its owner', async () => {
  const onFocus = jest.fn();
  await render(<Button buttonText="Save" onFocus={onFocus} />);
  await fireEvent(screen.getByRole('button'), 'focus');
  expect(onFocus).toHaveBeenCalledTimes(1);
});
