import { fireEvent, render, screen } from '@testing-library/react-native';

import { Slider } from './slider';

const layout = { nativeEvent: { layout: { width: 320, height: 48 } } };

test('moves with a screen reader and stays in its limits', async () => {
  const onValueChange = jest.fn();
  await render(<Slider accessibilityLabel="Volume" value={98} onValueChange={onValueChange} />);
  await fireEvent(screen.root!, 'layout', layout);
  const thumb = screen.getByLabelText('Volume');
  expect(thumb).toHaveAccessibilityValue({ min: 0, max: 100, now: 98, text: '98' });
  await fireEvent(thumb, 'accessibilityAction', { nativeEvent: { actionName: 'increment' } });
  expect(onValueChange).toHaveBeenCalledWith(100);
});

test('the ends of a range do not cross', async () => {
  const onValueChange = jest.fn();
  await render(<Slider accessibilityLabel={['From', 'To']} value={[50, 52]} onValueChange={onValueChange} />);
  await fireEvent(screen.root!, 'layout', layout);
  await fireEvent(screen.getByLabelText('From'), 'accessibilityAction', { nativeEvent: { actionName: 'increment' } });
  const [from, to] = onValueChange.mock.calls[0][0];
  expect(from).toBeLessThanOrEqual(to);
});
