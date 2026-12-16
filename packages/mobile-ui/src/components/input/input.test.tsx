import { fireEvent, render, screen } from '@testing-library/react-native';

import { Input } from './input';

test('reports typed text', async () => {
  const onChangeText = jest.fn();
  await render(<Input accessibilityLabel="Email" onChangeText={onChangeText} />);
  await fireEvent.changeText(screen.getByLabelText('Email'), 'a@b.sk');
  expect(onChangeText).toHaveBeenCalledWith('a@b.sk');
});

test('cannot be edited when disabled', async () => {
  await render(<Input accessibilityLabel="Email" disabled />);
  expect(screen.getByLabelText('Email')).toBeDisabled();
});

test('keeps the focus handlers of its owner', async () => {
  const onFocus = jest.fn();
  await render(<Input accessibilityLabel="Email" onFocus={onFocus} />);
  await fireEvent(screen.getByLabelText('Email'), 'focus');
  expect(onFocus).toHaveBeenCalledTimes(1);
});
