import { render, screen } from '@testing-library/react-native';

import { Spinner } from './spinner';

test('is announced only when it has a label', async () => {
  const view = await render(<Spinner />);
  expect(screen.queryByRole('progressbar')).toBeNull();
  await view.rerender(<Spinner accessibilityLabel="Loading" />);
  expect(screen.getByRole('progressbar', { name: 'Loading' })).toBeOnTheScreen();
});
