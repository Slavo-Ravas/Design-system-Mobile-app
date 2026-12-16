import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { Progress } from './progress';

export default { title: 'Components/Progress', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const Values: Story = {
  render: () => (
    <View className="gap-4">
      {[0, 25, 50, 75, 100].map((percent) => (
        <Progress key={percent} percent={percent} accessibilityLabel="Uploading" />
      ))}
    </View>
  ),
};
