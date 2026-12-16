import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { Text } from '../text/text';
import { Carousel, CarouselItem } from './carousel';

export default { title: 'Components/Carousel', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const OnePerView: Story = {
  render: () => (
    <Carousel>
      {[1, 2, 3, 4].map((n) => (
        <CarouselItem key={n}>
          <View className="aspect-square items-center justify-center bg-muted">
            <Text variant="h2">{n}</Text>
          </View>
        </CarouselItem>
      ))}
    </Carousel>
  ),
};

export const TwoPerView: Story = {
  render: () => (
    <Carousel itemsPerView={2}>
      {[1, 2, 3, 4].map((n) => (
        <CarouselItem key={n}>
          <View className="aspect-square items-center justify-center bg-muted">
            <Text variant="h2">{n}</Text>
          </View>
        </CarouselItem>
      ))}
    </Carousel>
  ),
};

export const Vertical: Story = {
  render: () => (
    <Carousel orientation="vertical" height={240}>
      {[1, 2, 3, 4].map((n) => (
        <CarouselItem key={n}>
          <View className="aspect-square items-center justify-center bg-muted">
            <Text variant="h2">{n}</Text>
          </View>
        </CarouselItem>
      ))}
    </Carousel>
  ),
};

export const WithoutButtons: Story = {
  render: () => (
    <Carousel itemsPerView={3} showButtons={false}>
      {[1, 2, 3, 4].map((n) => (
        <CarouselItem key={n}>
          <View className="aspect-square items-center justify-center bg-muted">
            <Text variant="h2">{n}</Text>
          </View>
        </CarouselItem>
      ))}
    </Carousel>
  ),
};
