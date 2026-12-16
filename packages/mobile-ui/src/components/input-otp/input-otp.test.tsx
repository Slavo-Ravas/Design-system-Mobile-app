import { fireEvent, render, screen } from '@testing-library/react-native';

import { InputOTP } from './input-otp';

test('keeps only digits and reports a complete code once', async () => {
  const onValueChange = jest.fn();
  const onComplete = jest.fn();
  await render(<InputOTP accessibilityLabel="Code" length={4} value="" onValueChange={onValueChange} onComplete={onComplete} />);
  await fireEvent.changeText(screen.getByLabelText('Code'), '12-a');
  expect(onValueChange).toHaveBeenLastCalledWith('12');
  expect(onComplete).not.toHaveBeenCalled();
  await fireEvent.changeText(screen.getByLabelText('Code'), '12 345');
  expect(onComplete).toHaveBeenCalledWith('1234');
});
