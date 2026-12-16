import { render, screen } from '@testing-library/react-native';

import { Avatar, AvatarGroup } from './avatar';

test('is read only when it has a name', async () => {
  await render(<Avatar fallbackText="JN" accessibilityLabel="Jana" />);
  expect(screen.getByRole('img', { name: 'Jana' })).toBeOnTheScreen();
});

test('shows initials in a group', async () => {
  await render(<AvatarGroup accessibilityLabel="Two members" avatars={[{ fallbackText: 'JN' }, { fallbackText: 'PK' }]} />);
  expect(screen.getByLabelText('Two members')).toBeOnTheScreen();
  expect(screen.getByText('PK', { includeHiddenElements: true })).toBeOnTheScreen();
});
