import { fireEvent, render, screen } from '@testing-library/react-native';

import { InputComplex } from './input-complex';

test('its inner label names the field', async () => {
  const onChangeText = jest.fn();
  await render(<InputComplex label="Phone" prefix="+421" onChangeText={onChangeText} />);
  await fireEvent.changeText(screen.getByLabelText('Phone'), '900');
  expect(onChangeText).toHaveBeenCalledWith('900');
});
