import { render, screen } from '@testing-library/react-native';

import { Check } from 'lucide-react-native';

import { Icon } from './icon';

test('is skipped by screen readers', async () => {
  await render(<Icon as={Check} testID="icon" />);
  expect(screen.queryByTestId('icon')).toBeNull();
  expect(screen.getByTestId('icon', { includeHiddenElements: true })).toBeOnTheScreen();
});
