import { render, screen } from '@testing-library/react-native';

import { Field } from '../field/field';
import { DatePicker } from './date-picker';
import { TimePicker } from './time-picker';

test('shows the date and takes its name from the field', async () => {
  await render(
    <Field label="Birthday">
      <DatePicker value={new Date(2025, 0, 10)} onValueChange={jest.fn()} />
    </Field>
  );
  expect(screen.getByLabelText('Birthday')).toHaveAccessibilityValue({ text: 'Jan 10, 2025' });
});

test('writes a range', async () => {
  await render(<DatePicker title="Stay" mode="range" value={{ from: new Date(2025, 0, 10), to: new Date(2025, 0, 12) }} onValueChange={jest.fn()} />);
  expect(screen.getByText('Jan 10, 2025 – Jan 12, 2025')).toBeOnTheScreen();
});

test('writes the time in the chosen format', async () => {
  await render(<TimePicker title="Time" value="14:30" onValueChange={jest.fn()} />);
  expect(screen.getByLabelText('Time')).toHaveAccessibilityValue({ text: '14:30' });
  await screen.rerender(<TimePicker title="Time" is24Hour={false} value="14:30" onValueChange={jest.fn()} />);
  expect(screen.getByText(/^2:30\sPM$/)).toBeOnTheScreen();
});
