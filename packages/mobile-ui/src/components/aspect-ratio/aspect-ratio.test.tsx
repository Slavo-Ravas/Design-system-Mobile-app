import { render, screen } from '@testing-library/react-native';

import { Text } from '../text/text';
import { AspectRatio } from './aspect-ratio';

test('reserves the shape for its content', async () => {
  await render(
    <AspectRatio ratio="16:9" testID="frame">
      <Text>Map</Text>
    </AspectRatio>
  );
  expect(screen.getByTestId('frame')).toHaveStyle({ aspectRatio: 16 / 9 });
  expect(screen.getByText('Map')).toBeOnTheScreen();
});
