import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { BadgeNumber } from './badge-number';

export default { title: 'Components/BadgeNumber', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

const VARIANTS = ['default', 'secondary', 'outline', 'verified', 'success', 'pending', 'error', 'info'] as const;

export const Variants: Story = {
  render: () => (
    <View className="flex-row gap-4">
      {VARIANTS.map((variant) => (
        <BadgeNumber key={variant} variant={variant} badgeText={8} />
      ))}
      <BadgeNumber badgeText={120} />
    </View>
  ),
};
