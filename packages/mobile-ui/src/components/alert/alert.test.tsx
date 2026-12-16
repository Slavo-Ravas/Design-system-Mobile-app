import { fireEvent, render, screen } from '@testing-library/react-native';

import { Alert } from './alert';

test('its button can be pressed', async () => {
  const onButtonPress = jest.fn();
  await render(<Alert title="Archived" buttonText="Undo" onButtonPress={onButtonPress} />);
  await fireEvent.press(screen.getByRole('button', { name: 'Undo' }));
  expect(onButtonPress).toHaveBeenCalledTimes(1);
});
