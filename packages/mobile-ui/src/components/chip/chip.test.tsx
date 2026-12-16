import { fireEvent, render, screen } from '@testing-library/react-native';

import { Chip } from './chip';

test('turns on and says it is on', async () => {
  const onSelectedChange = jest.fn();
  await render(<Chip label="Nearby" selected={false} onSelectedChange={onSelectedChange} />);
  await fireEvent.press(screen.getByRole('button', { name: 'Nearby' }));
  expect(onSelectedChange).toHaveBeenCalledWith(true);
  await screen.rerender(<Chip label="Nearby" selected disabled onSelectedChange={onSelectedChange} />);
  expect(screen.getByRole('button', { name: 'Nearby' })).toBeSelected();
  expect(screen.getByRole('button', { name: 'Nearby' })).toBeDisabled();
});
