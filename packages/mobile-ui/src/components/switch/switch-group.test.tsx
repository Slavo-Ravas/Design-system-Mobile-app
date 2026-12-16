import { render, screen } from '@testing-library/react-native';

import { Switch } from './switch';
import { SwitchGroup } from './switch-group';

test('names the group', async () => {
  await render(
    <SwitchGroup accessibilityLabel="Alerts">
      <Switch label="E-mail" checked onCheckedChange={jest.fn()} />
    </SwitchGroup>
  );
  expect(screen.getByLabelText('Alerts')).toBeOnTheScreen();
  expect(screen.getByRole('switch', { name: 'E-mail' })).toBeChecked();
});
