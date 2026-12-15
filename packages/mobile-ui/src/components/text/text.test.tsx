import { render, screen } from '@testing-library/react-native';

import { Text } from './text';

test('headings are announced as headings, body text is not', async () => {
  await render(
    <>
      <Text variant="h1">Title</Text>
      <Text>Body</Text>
    </>,
  );
  expect(screen.getByRole('heading', { name: 'Title' })).toBeOnTheScreen();
  expect(screen.getAllByRole('heading')).toHaveLength(1);
});
