import { fireEvent, render, screen } from '@testing-library/react-native';

import { Checkbox } from './checkbox';

test('is announced with its state and reports the new one', async () => {
  const onCheckedChange = jest.fn();
  await render(<Checkbox label="News" checked onCheckedChange={onCheckedChange} />);
  const control = screen.getByRole('checkbox', { name: 'News' });
  expect(control).toBeChecked();
  await fireEvent.press(control);
  expect(onCheckedChange).toHaveBeenCalledWith(false);
});

test('ignores presses when disabled', async () => {
  const onCheckedChange = jest.fn();
  await render(<Checkbox label="News" checked={false} disabled onCheckedChange={onCheckedChange} />);
  const control = screen.getByRole('checkbox', { name: 'News' });
  await fireEvent.press(control);
  expect(onCheckedChange).not.toHaveBeenCalled();
  expect(control).toBeDisabled();
});
