import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { Skeleton, SkeletonBlock } from './skeleton';

export default { title: 'Components/Skeleton', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const Variants: Story = {
  render: () => (
    <View className="gap-4">
      <Skeleton />
      <Skeleton variant="card" />
      <Skeleton variant="text" />
    </View>
  ),
};

export const Own: Story = {
  render: () => <SkeletonBlock className="h-12 w-full rounded-lg" />,
};
