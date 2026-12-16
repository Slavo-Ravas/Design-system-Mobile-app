import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { Text } from '../text/text';
import { Divider } from './divider';

export default { title: 'Components/Divider', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const Horizontal: Story = { render: () => <Divider /> };
export const Vertical: Story = {
  render: () => (
    <View className="h-6 flex-row gap-3">
      <Text>One</Text>
      <Divider orientation="vertical" />
      <Text>Two</Text>
    </View>
  ),
};
