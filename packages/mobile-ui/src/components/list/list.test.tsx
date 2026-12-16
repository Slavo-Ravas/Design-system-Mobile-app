import { render, screen } from '@testing-library/react-native';

import { List } from './list';

test('shows every point', async () => {
  await render(<List items={['First', 'Second']} />);
  expect(screen.getByText('First')).toBeOnTheScreen();
  expect(screen.getByText('Second')).toBeOnTheScreen();
});
