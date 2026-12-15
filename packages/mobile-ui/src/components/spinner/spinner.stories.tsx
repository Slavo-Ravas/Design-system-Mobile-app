import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';

import { Spinner } from './spinner';

export default {
  title: 'Components/Spinner',
  decorators: [
    (Story) => (
      <View className="flex-1 bg-background p-4">
        <Story />
      </View>
    ),
  ],
} satisfies Meta;

export const Sizes: StoryObj = {
  render: () => (
    <View className="flex-row items-center gap-4">
      {([3, 4, 5, 6, 8] as const).map((size) => (
        <Spinner key={size} size={size} accessibilityLabel="Loading" />
      ))}
    </View>
  ),
};
