import { render, screen } from '@testing-library/react-native';

import { BadgeNumber } from './badge-number';

test('shortens numbers over 99', async () => {
  await render(<BadgeNumber badgeText={120} />);
  expect(screen.getByText('99+')).toBeOnTheScreen();
});
