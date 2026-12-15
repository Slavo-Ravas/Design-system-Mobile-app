import type { Meta, StoryObj } from '@storybook/react-native';
import { Check } from 'lucide-react-native';
import { View } from 'react-native';

import { Icon } from './icon';

export default {
  title: 'Components/Icon',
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
      <Icon as={Check} className="size-4" />
      <Icon as={Check} />
      <Icon as={Check} className="size-8 text-primary" />
    </View>
  ),
};
