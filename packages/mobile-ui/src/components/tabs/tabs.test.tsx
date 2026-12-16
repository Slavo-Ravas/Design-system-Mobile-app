import { fireEvent, render, screen } from '@testing-library/react-native';

import { Tabs } from './tabs';

test.each(['default', 'underlined'] as const)('switches in the %s variant', async (variant) => {
  const onValueChange = jest.fn();
  await render(
    <Tabs
      variant={variant}
      items={[
        { value: 'all', label: 'All' },
        { value: 'unread', label: 'Unread', badge: 3 },
        { value: 'old', label: 'Old', disabled: true },
      ]}
      value="all"
      onValueChange={onValueChange}
    />
  );
  expect(screen.getByRole('tab', { name: 'All' })).toBeSelected();
  await fireEvent.press(screen.getByRole('tab', { name: 'Old' }));
  await fireEvent.press(screen.getByRole('tab', { name: 'Unread, 3' }));
  expect(onValueChange.mock.calls).toEqual([['unread']]);
});
