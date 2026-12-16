import { fireEvent, render, screen } from '@testing-library/react-native';

import { Text } from '../text/text';
import { Carousel, CarouselItem } from './carousel';

test('moves with the arrows and says where it is', async () => {
  await render(
    <Carousel>
      <CarouselItem>
        <Text>One</Text>
      </CarouselItem>
      <CarouselItem>
        <Text>Two</Text>
      </CarouselItem>
    </Carousel>
  );
  expect(screen.getByRole('button', { name: 'Previous slide' })).toBeDisabled();
  await fireEvent.press(screen.getByRole('button', { name: 'Next slide' }));
  expect(screen.getByText('Slide 2 of 2')).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Next slide' })).toBeDisabled();
});
