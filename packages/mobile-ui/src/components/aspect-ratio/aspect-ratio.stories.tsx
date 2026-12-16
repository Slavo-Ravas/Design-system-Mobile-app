import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { Text } from '../text/text';
import { AspectRatio } from './aspect-ratio';

export default { title: 'Components/AspectRatio', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const Ratios: Story = {
  render: () => (
    <View className="gap-4">
      {(['16:9', '4:3', '1:1'] as const).map((ratio) => (
        <AspectRatio key={ratio} ratio={ratio} className="items-center justify-center">
          <Text variant="muted">{ratio}</Text>
        </AspectRatio>
      ))}
    </View>
  ),
};
