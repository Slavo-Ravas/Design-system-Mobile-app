import { fireEvent, render, screen } from '@testing-library/react-native';

import { Toggle } from './toggle';
import { ToggleGroup } from './toggle-group';

const options = [
  { value: 'day', toggleText: 'Day' },
  { value: 'week', toggleText: 'Week' },
];

test('turns on and off', async () => {
  const onPressedChange = jest.fn();
  await render(<Toggle toggleText="Bold" pressed onPressedChange={onPressedChange} />);
  expect(screen.getByRole('button', { name: 'Bold' })).toBeSelected();
  await fireEvent.press(screen.getByRole('button', { name: 'Bold' }));
  expect(onPressedChange).toHaveBeenCalledWith(false);
});

test('a group keeps exactly one on, or any number with multiple', async () => {
  const onValueChange = jest.fn();
  await render(<ToggleGroup accessibilityLabel="View" options={options} value="day" onValueChange={onValueChange} />);
  await fireEvent.press(screen.getByRole('button', { name: 'Week' }));
  expect(onValueChange).toHaveBeenLastCalledWith('week');
  await screen.rerender(<ToggleGroup multiple accessibilityLabel="View" options={options} value={['day']} onValueChange={onValueChange} />);
  await fireEvent.press(screen.getByRole('button', { name: 'Week' }));
  expect(onValueChange).toHaveBeenLastCalledWith(['day', 'week']);
  await fireEvent.press(screen.getByRole('button', { name: 'Day' }));
  expect(onValueChange).toHaveBeenLastCalledWith([]);
});
