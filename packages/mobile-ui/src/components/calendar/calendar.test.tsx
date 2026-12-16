import { fireEvent, render, screen } from '@testing-library/react-native';

import { Calendar } from './calendar';
import { dayKey, monthWeeks, weekNumber } from './dates';
import { TimePresets } from './time-presets';

const january = new Date(2025, 0, 1);

test('weeks start on the chosen day', () => {
  const key = (start: 0 | 1) => dayKey(monthWeeks(january, start)[0]?.[0] as Date);
  expect(key(0)).toBe(dayKey(new Date(2024, 11, 29)));
  expect(key(1)).toBe(dayKey(new Date(2024, 11, 30)));
});

test('numbers weeks the ISO way', () => {
  expect(weekNumber(new Date(2024, 11, 30))).toBe(1);
  expect(weekNumber(new Date(2027, 0, 1))).toBe(53);
});

test('chooses a day, but not an unavailable one', async () => {
  const onValueChange = jest.fn();
  await render(<Calendar defaultMonth={january} isUnavailable={(date) => date.getDate() === 15} onValueChange={onValueChange} />);
  await fireEvent.press(screen.getByRole('button', { name: /January 15, 2025/ }));
  expect(onValueChange).not.toHaveBeenCalled();
  await fireEvent.press(screen.getByRole('button', { name: /January 16, 2025/ }));
  expect(dayKey(onValueChange.mock.calls[0][0])).toBe(dayKey(new Date(2025, 0, 16)));
});

test('a range starts again when the second day is earlier', async () => {
  const onValueChange = jest.fn();
  await render(<Calendar mode="range" defaultMonth={january} value={{ from: new Date(2025, 0, 10) }} onValueChange={onValueChange} />);
  await fireEvent.press(screen.getByRole('button', { name: /January 20, 2025/ }));
  expect(onValueChange.mock.lastCall[0].to.getDate()).toBe(20);
  await fireEvent.press(screen.getByRole('button', { name: /January 5, 2025/ }));
  expect(onValueChange.mock.lastCall[0].from.getDate()).toBe(5);
});

test('moves to the next month', async () => {
  await render(<Calendar defaultMonth={january} onValueChange={jest.fn()} />);
  await fireEvent.press(screen.getByRole('button', { name: 'Next month' }));
  expect(screen.getByText('February 2025')).toBeOnTheScreen();
});

test('offers times', async () => {
  const onValueChange = jest.fn();
  await render(<TimePresets accessibilityLabel="Time" times={['9:00', '9:30']} unavailable={['9:00']} onValueChange={onValueChange} />);
  await fireEvent.press(screen.getByLabelText('9:00'));
  await fireEvent.press(screen.getByLabelText('9:30'));
  expect(onValueChange.mock.calls).toEqual([['9:30']]);
});
