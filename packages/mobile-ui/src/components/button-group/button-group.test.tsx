import { fireEvent, render, screen } from '@testing-library/react-native';

import { ButtonGroup, InputButtonGroup } from './button-group';

test('presses only the button that is not disabled', async () => {
  const reply = jest.fn();
  const archive = jest.fn();
  await render(
    <ButtonGroup
      buttons={[
        { buttonText: 'Reply', onPress: reply },
        { buttonText: 'Archive', onPress: archive, disabled: true },
      ]}
    />
  );
  await fireEvent.press(screen.getByRole('button', { name: 'Reply' }));
  await fireEvent.press(screen.getByRole('button', { name: 'Archive' }));
  expect(reply).toHaveBeenCalledTimes(1);
  expect(archive).not.toHaveBeenCalled();
});

test('joins an input with a button', async () => {
  const add = jest.fn();
  await render(<InputButtonGroup accessibilityLabel="Tag" endButton={{ buttonText: 'Add', onPress: add }} />);
  expect(screen.getByLabelText('Tag')).toBeOnTheScreen();
  await fireEvent.press(screen.getByRole('button', { name: 'Add' }));
  expect(add).toHaveBeenCalled();
});
