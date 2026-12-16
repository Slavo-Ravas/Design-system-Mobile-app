import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { FieldSeparator } from './field-separator';

export default { title: 'Components/FieldSeparator', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const Variants: Story = {
  render: () => (
    <View className="gap-4">
      <FieldSeparator />
      <FieldSeparator text="or continue with" />
    </View>
  ),
};
