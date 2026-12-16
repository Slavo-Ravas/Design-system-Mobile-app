import { fireEvent, render, screen } from '@testing-library/react-native';

import { Combobox } from './combobox';

const cities = [
  { value: 'ke', label: 'Košice' },
  { value: 'za', label: 'Žilina' },
];

test('finds an option without accents and chooses it', async () => {
  const onValueChange = jest.fn();
  await render(<Combobox title="City" options={cities} onValueChange={onValueChange} />);
  await fireEvent.changeText(screen.getByPlaceholderText('Search'), 'kos');
  expect(screen.queryByRole('radio', { name: 'Žilina' })).toBeNull();
  await fireEvent.press(screen.getByRole('radio', { name: 'Košice' }));
  expect(onValueChange).toHaveBeenCalledWith('ke');
});

test('says when nothing is found', async () => {
  await render(<Combobox title="City" options={cities} onValueChange={jest.fn()} />);
  await fireEvent.changeText(screen.getByPlaceholderText('Search'), 'xyz');
  expect(screen.getByText('No results')).toBeOnTheScreen();
});

test('adds and removes with multiple', async () => {
  const onValueChange = jest.fn();
  await render(<Combobox multiple title="City" options={[{ label: 'Slovakia', options: cities }]} value={['ke']} onValueChange={onValueChange} />);
  expect(screen.getByRole('combobox', { name: 'City' })).toHaveAccessibilityValue({ text: 'Košice' });
  await fireEvent.press(screen.getByRole('checkbox', { name: 'Žilina' }));
  expect(onValueChange).toHaveBeenLastCalledWith(['ke', 'za']);
  await fireEvent.press(screen.getByRole('checkbox', { name: 'Košice' }));
  expect(onValueChange).toHaveBeenLastCalledWith([]);
});
