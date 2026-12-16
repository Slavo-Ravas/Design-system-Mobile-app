import { render, screen } from '@testing-library/react-native';

import { Progress } from './progress';

test('says how much is done and stays between 0 and 100', async () => {
  await render(<Progress percent={140} accessibilityLabel="Uploading" />);
  expect(screen.getByRole('progressbar', { name: 'Uploading' })).toHaveAccessibilityValue({ min: 0, max: 100, now: 100 });
});
