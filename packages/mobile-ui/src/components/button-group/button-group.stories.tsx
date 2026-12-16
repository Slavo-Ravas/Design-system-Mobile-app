import type { Meta, StoryObj } from '@storybook/react-native';
import { Plus } from 'lucide-react-native';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { ButtonGroup, InputButtonGroup } from './button-group';

export default { title: 'Components/ButtonGroup', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

const noop = () => {};
const buttons = [
  { buttonText: 'Reply', onPress: noop },
  { buttonText: 'Archive', onPress: noop },
  { icon: Plus, accessibilityLabel: 'More', onPress: noop },
];

export const Variants: Story = {
  render: () => (
    <View className="gap-4">
      {(['outline', 'default', 'secondary'] as const).map((variant) => (
        <ButtonGroup key={variant} variant={variant} buttons={buttons} />
      ))}
    </View>
  ),
};

export const Vertical: Story = {
  render: () => <ButtonGroup orientation="vertical" buttons={buttons} />,
};

export const Disabled: Story = {
  render: () => (
    <ButtonGroup
      buttons={[
        { buttonText: 'Reply', onPress: noop },
        { buttonText: 'Archive', onPress: noop, disabled: true },
      ]}
    />
  ),
};

export const WithInput: Story = {
  render: () => (
    <View className="gap-4">
      <InputButtonGroup accessibilityLabel="Website" placeholder="example.com" startButton={{ buttonText: 'https://', onPress: noop }} />
      <InputButtonGroup accessibilityLabel="Tag" placeholder="New tag" endButton={{ icon: Plus, accessibilityLabel: 'Add', onPress: noop }} />
    </View>
  ),
};
