import { render, screen } from '@testing-library/react-native';

import { FieldSeparator } from './field-separator';

test('shows its text', async () => {
  await render(<FieldSeparator text="or" />);
  expect(screen.getByText('or')).toBeOnTheScreen();
});
