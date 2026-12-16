import { fireEvent, render, screen } from '@testing-library/react-native';

import { Trash2 } from 'lucide-react-native';

import { TopBar } from './top-bar';

test('has a heading, a translated back button and named actions', async () => {
  const onBackPress = jest.fn();
  const onDelete = jest.fn();
  await render(
    <TopBar
      title="Detail"
      backLabel="Späť"
      onBackPress={onBackPress}
      actionButtons={[{ icon: Trash2, accessibilityLabel: 'Delete', onPress: onDelete }]}
    />,
  );
  expect(screen.getByRole('heading', { name: 'Detail' })).toBeOnTheScreen();
  await fireEvent.press(screen.getByRole('button', { name: 'Späť' }));
  await fireEvent.press(screen.getByRole('button', { name: 'Delete' }));
  expect(onBackPress).toHaveBeenCalledTimes(1);
  expect(onDelete).toHaveBeenCalledTimes(1);
});
