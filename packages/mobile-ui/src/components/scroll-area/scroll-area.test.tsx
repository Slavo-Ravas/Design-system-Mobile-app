import { render, screen } from '@testing-library/react-native';

import { Text } from '../text/text';
import { ScrollArea } from './scroll-area';

test('shows its content', async () => {
  await render(
    <ScrollArea orientation="horizontal">
      <Text>Row</Text>
    </ScrollArea>
  );
  expect(screen.getByText('Row')).toBeOnTheScreen();
});
