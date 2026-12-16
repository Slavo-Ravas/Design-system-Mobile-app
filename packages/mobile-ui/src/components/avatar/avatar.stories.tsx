import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { Avatar, AvatarGroup } from './avatar';

export default { title: 'Components/Avatar', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

const photo = { uri: 'https://reactnative.dev/img/tiny_logo.png' };

export const Sizes: Story = {
  render: () => (
    <View className="flex-row items-center gap-4">
      {([12, 10, 8, 6, 5] as const).map((size) => (
        <Avatar key={size} size={size} fallbackText="JN" />
      ))}
    </View>
  ),
};

export const WithImage: Story = {
  render: () => <Avatar size={12} source={photo} fallbackText="JN" accessibilityLabel="Jana Nová" />,
};

export const BrokenImage: Story = {
  render: () => <Avatar size={12} source={{ uri: 'https://invalid.invalid/x.png' }} fallbackText="JN" />,
};

export const Group: Story = {
  render: () => <AvatarGroup avatars={[{ source: photo, fallbackText: 'A' }, { fallbackText: 'JN' }, { fallbackText: 'PK' }]} />,
};
