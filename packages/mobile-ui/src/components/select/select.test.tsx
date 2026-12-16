import { fireEvent, render, screen } from '@testing-library/react-native';

import { Field } from '../field/field';
import { Select } from './select';

const options = [
  { value: 'sk', label: 'Slovakia' },
  { value: 'cz', label: 'Czechia', disabled: true },
];

test('says its name and the chosen option', async () => {
  await render(
    <Field label="Country">
      <Select options={options} value="sk" onValueChange={jest.fn()} />
    </Field>,
  );
  expect(screen.getByRole('combobox', { name: 'Country' })).toHaveAccessibilityValue({ text: 'Slovakia' });
  expect(screen.getByRole('radio', { name: 'Slovakia' })).toBeChecked();
});

test('reports the chosen option and ignores a disabled one', async () => {
  const onValueChange = jest.fn();
  await render(<Select title="Country" options={[{ label: 'Europe', options }]} onValueChange={onValueChange} />);
  await fireEvent.press(screen.getByRole('radio', { name: 'Czechia' }));
  expect(onValueChange).not.toHaveBeenCalled();
  await fireEvent.press(screen.getByRole('radio', { name: 'Slovakia' }));
  expect(onValueChange).toHaveBeenCalledWith('sk');
});
