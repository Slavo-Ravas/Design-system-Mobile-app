import { render, screen } from '@testing-library/react-native';

import { Checkbox } from './checkbox';
import { CheckboxGroup } from './checkbox-group';

test('names the group', async () => {
  await render(
    <CheckboxGroup accessibilityLabel="News">
      <Checkbox label="E-mail" checked onCheckedChange={jest.fn()} />
    </CheckboxGroup>
  );
  expect(screen.getByLabelText('News')).toBeOnTheScreen();
  expect(screen.getByRole('checkbox', { name: 'E-mail' })).toBeChecked();
});
