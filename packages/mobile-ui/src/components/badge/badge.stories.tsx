import type { Meta, StoryObj } from '@storybook/react-native';
import { ArrowRight, Check } from 'lucide-react-native';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { Badge } from './badge';

export default { title: 'Components/Badge', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

const VARIANTS = ['default', 'secondary', 'outline', 'verified', 'success', 'pending', 'error', 'info'] as const;

export const Variants: Story = {
  render: () => (
    <View className="gap-4">
      {VARIANTS.map((variant) => (
        <Badge key={variant} variant={variant} label={variant} />
      ))}
    </View>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <View className="gap-4">
      <Badge label="Done" leftIcon={Check} />
      <Badge label="Next" variant="outline" rightIcon={ArrowRight} />
    </View>
  ),
};
