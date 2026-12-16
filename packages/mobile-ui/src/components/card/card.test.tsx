import { render, screen } from '@testing-library/react-native';

import { Card } from './card';

test('its title is a heading', async () => {
  await render(<Card title="Plan" description="Monthly" />);
  expect(screen.getByRole('heading', { name: 'Plan' })).toBeOnTheScreen();
  expect(screen.getByText('Monthly')).toBeOnTheScreen();
});
