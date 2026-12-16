import { fireEvent, render, screen } from '@testing-library/react-native';

import { RadioButton, RadioGroup } from './radio-button';

test('only the chosen option is checked and a press reports another', async () => {
  const onValueChange = jest.fn();
  await render(
    <RadioGroup accessibilityLabel="Plan" value="a" onValueChange={onValueChange}>
      <RadioButton value="a" label="Starter" />
      <RadioButton value="b" label="Pro" />
      <RadioButton value="c" label="Old" disabled />
    </RadioGroup>,
  );
  expect(screen.getByRole('radio', { name: 'Starter' })).toBeChecked();
  expect(screen.getByRole('radio', { name: 'Pro' })).not.toBeChecked();
  await fireEvent.press(screen.getByRole('radio', { name: 'Old' }));
  expect(onValueChange).not.toHaveBeenCalled();
  await fireEvent.press(screen.getByRole('radio', { name: 'Pro' }));
  expect(onValueChange).toHaveBeenCalledWith('b');
});
