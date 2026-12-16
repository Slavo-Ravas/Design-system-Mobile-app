import { render, screen } from '@testing-library/react-native';

import { Badge } from './badge';

test('shows its label', async () => {
  await render(<Badge variant="verified" label="Verified" />);
  expect(screen.getByText('Verified')).toBeOnTheScreen();
});
