import { fireEvent, render, screen } from '@testing-library/react-native';

import { House, User } from 'lucide-react-native';

import { BottomNavigation } from './bottom-navigation';

test('marks the active section and reports another one, even without visible labels', async () => {
  const onValueChange = jest.fn();
  await render(
    <BottomNavigation
      showLabel={false}
      value="home"
      onValueChange={onValueChange}
      items={[
        { value: 'home', label: 'Home', icon: House },
        { value: 'profile', label: 'Profile', icon: User },
      ]}
    />,
  );
  expect(screen.getByRole('tab', { name: 'Home' })).toBeSelected();
  await fireEvent.press(screen.getByRole('tab', { name: 'Profile' }));
  expect(onValueChange).toHaveBeenCalledWith('profile');
});
