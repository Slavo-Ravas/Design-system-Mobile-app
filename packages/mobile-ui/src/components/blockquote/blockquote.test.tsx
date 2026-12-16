import { render, screen } from '@testing-library/react-native';

import { Blockquote } from './blockquote';

test('shows the quotation', async () => {
  await render(<Blockquote text="Less, but better." />);
  expect(screen.getByText('Less, but better.')).toBeOnTheScreen();
});
