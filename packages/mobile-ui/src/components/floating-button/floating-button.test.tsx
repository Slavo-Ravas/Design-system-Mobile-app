import { fireEvent, render, screen } from '@testing-library/react-native';
import { Plus } from 'lucide-react-native';

import { FloatingButton } from './floating-button';

test('an icon alone has a name', async () => {
  const onPress = jest.fn();
  await render(<FloatingButton leftIcon={Plus} accessibilityLabel="New message" onPress={onPress} />);
  await fireEvent.press(screen.getByRole('button', { name: 'New message' }));
  expect(onPress).toHaveBeenCalled();
});

test('a disabled one does nothing', async () => {
  const onPress = jest.fn();
  await render(<FloatingButton disabled buttonText="New" onPress={onPress} />);
  await fireEvent.press(screen.getByRole('button', { name: 'New' }));
  expect(onPress).not.toHaveBeenCalled();
});
