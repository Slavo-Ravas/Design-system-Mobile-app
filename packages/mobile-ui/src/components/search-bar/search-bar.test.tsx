import { fireEvent, render, screen } from '@testing-library/react-native';

import { SearchBar } from './search-bar';
import { SearchInput } from './search-input';

test('clears the text', async () => {
  const onChangeText = jest.fn();
  await render(<SearchInput placeholder="Search" value="geist" onChangeText={onChangeText} />);
  await fireEvent.press(screen.getByRole('button', { name: 'Clear' }));
  expect(onChangeText).toHaveBeenCalledWith('');
});

test('has nothing to clear when empty', async () => {
  await render(<SearchInput placeholder="Search" value="" onChangeText={jest.fn()} />);
  expect(screen.queryByRole('button', { name: 'Clear' })).toBeNull();
});

test('goes back', async () => {
  const onBackPress = jest.fn();
  await render(<SearchBar placeholder="Search" value="" onChangeText={jest.fn()} onBackPress={onBackPress} />);
  await fireEvent.press(screen.getByRole('button', { name: 'Back' }));
  expect(onBackPress).toHaveBeenCalled();
});
