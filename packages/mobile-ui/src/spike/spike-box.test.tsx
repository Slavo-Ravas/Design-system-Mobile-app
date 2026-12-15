import { fireEvent, render, screen } from '@testing-library/react-native';
import { SpikeBox } from './spike-box';

test('is a named button that reacts to a press', async () => {
  const onPress = jest.fn();
  await render(<SpikeBox label="Open" onPress={onPress} />);
  await fireEvent.press(screen.getByRole('button', { name: 'Open' }));
  expect(onPress).toHaveBeenCalledTimes(1);
});
