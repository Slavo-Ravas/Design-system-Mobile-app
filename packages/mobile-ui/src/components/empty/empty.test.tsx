import { render, screen } from '@testing-library/react-native';

import { Empty } from './empty';

test('says what is missing', async () => {
  await render(<Empty title="No projects" description="Create one." />);
  expect(screen.getByText('No projects')).toBeOnTheScreen();
  expect(screen.getByText('Create one.')).toBeOnTheScreen();
});
