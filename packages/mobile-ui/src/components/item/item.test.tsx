import { fireEvent, render, screen } from '@testing-library/react-native';

import { ActionItem, ActionItemGroup, Item } from './item';

test('a row with onPress is one button', async () => {
  const onPress = jest.fn();
  await render(<Item title="Profile" description="Jana" onPress={onPress} />);
  await fireEvent.press(screen.getByRole('button', { name: /Profile/ }));
  expect(onPress).toHaveBeenCalled();
});

test('a row without onPress is only text', async () => {
  await render(<Item title="Profile" />);
  expect(screen.queryByRole('button')).toBeNull();
});

test('disabled action does nothing', async () => {
  const onPress = jest.fn();
  await render(
    <ActionItemGroup>
      <ActionItem title="Settings" disabled onPress={onPress} />
    </ActionItemGroup>
  );
  await fireEvent.press(screen.getByRole('button', { name: 'Settings' }));
  expect(onPress).not.toHaveBeenCalled();
});
