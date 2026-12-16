import { render, screen } from '@testing-library/react-native';

import { Divider } from './divider';

test('is skipped by screen readers', async () => {
  await render(<Divider />);
  expect(screen.toJSON()).toHaveProperty('props.aria-hidden', true);
});
