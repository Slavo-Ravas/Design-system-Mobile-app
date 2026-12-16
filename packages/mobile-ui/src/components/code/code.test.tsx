import { render, screen } from '@testing-library/react-native';

import { Code, InlineCode } from './code';

test('shows the code as it is', async () => {
  await render(<InlineCode text="npm install" />);
  expect(screen.getByText('npm install')).toBeOnTheScreen();
  await screen.rerender(<Code text={'a\n  b'} />);
  expect(screen.getByText('a\n  b', { normalizer: (text) => text })).toBeOnTheScreen();
});
