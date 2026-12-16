import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { Textarea } from './textarea';

export default { title: 'Components/Textarea', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const States: Story = {
  render: () => (
    <View className="gap-4">
      <Textarea accessibilityLabel="Default" placeholder="Default" />
      <Textarea accessibilityLabel="Filled" defaultValue={'Grows\nwith\nthe text'} />
      <Textarea accessibilityLabel="Error" placeholder="Error" error />
      <Textarea accessibilityLabel="Disabled" placeholder="Disabled" disabled />
    </View>
  ),
};
