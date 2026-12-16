import type { Meta, StoryObj } from '@storybook/react-native';
import { ArrowRight, Plus } from 'lucide-react-native';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { FloatingButton } from './floating-button';

export default { title: 'Components/FloatingButton', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const Variants: Story = {
  render: () => (
    <View className="gap-4">
      <FloatingButton leftIcon={Plus} accessibilityLabel="New message" onPress={() => {}} />
      <FloatingButton leftIcon={Plus} buttonText="New message" onPress={() => {}} />
      <FloatingButton buttonText="Continue" rightIcon={ArrowRight} onPress={() => {}} />
    </View>
  ),
};

export const Disabled: Story = {
  render: () => (
    <View className="gap-4">
      <FloatingButton disabled leftIcon={Plus} accessibilityLabel="New message" onPress={() => {}} />
      <FloatingButton disabled leftIcon={Plus} buttonText="New message" onPress={() => {}} />
    </View>
  ),
};
