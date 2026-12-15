import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';

import { Text } from './text';

export default {
  title: 'Components/Text',
  decorators: [
    (Story) => (
      <View className="flex-1 bg-background p-4">
        <Story />
      </View>
    ),
  ],
} satisfies Meta;

export const AllVariants: StoryObj = {
  render: () => (
    <View className="gap-3">
      {(['h1', 'h2', 'h3', 'h4', 'lead', 'large', 'p', 'small', 'muted'] as const).map((variant) => (
        <Text key={variant} variant={variant}>{`${variant} Žltý kôň`}</Text>
      ))}
    </View>
  ),
};
