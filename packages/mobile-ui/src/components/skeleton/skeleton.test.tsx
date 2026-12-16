import { render, screen } from '@testing-library/react-native';

import { Skeleton } from './skeleton';

test('is read as one busy element', async () => {
  await render(<Skeleton variant="card" />);
  expect(screen.getByRole('progressbar', { name: 'Loading' })).toBeBusy();
});
