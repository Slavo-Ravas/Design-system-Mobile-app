import type { Meta, StoryObj } from '@storybook/react-native';
import { Circle, Search } from 'lucide-react-native';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { Icon } from '../icon/icon';
import { Text } from '../text/text';
import { Input } from './input';

export default { title: 'Components/Input', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

const addon = <Icon as={Circle} className="size-4" />;

/** Tap one to see Active. */
export const States: Story = {
  render: () => (
    <View className="gap-4">
      <Input accessibilityLabel="Default" placeholder="Default" />
      <Input accessibilityLabel="Filled" defaultValue="Filled" />
      <Input accessibilityLabel="Error" placeholder="Error" error />
      <Input accessibilityLabel="Disabled" placeholder="Disabled" disabled />
    </View>
  ),
};

export const WithAddons: Story = {
  render: () => (
    <View className="gap-4">
      <Input accessibilityLabel="Search" placeholder="Search" leftAddon={<Icon as={Search} className="size-4" />} />
      <Input accessibilityLabel="Price" placeholder="0.00" keyboardType="decimal-pad" rightAddon={<Text>EUR</Text>} />
      <Input accessibilityLabel="Both" placeholder="Both" leftAddon={addon} rightAddon={addon} />
    </View>
  ),
};
