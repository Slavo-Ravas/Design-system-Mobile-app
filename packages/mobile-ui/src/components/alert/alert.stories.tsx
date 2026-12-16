import type { Meta, StoryObj } from '@storybook/react-native';
import { Gift } from 'lucide-react-native';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { Alert } from './alert';

export default { title: 'Components/Alert', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

const VARIANTS = ['default', 'info', 'success', 'warning', 'error'] as const;

export const Variants: Story = {
  render: () => (
    <View className="gap-4">
      {VARIANTS.map((variant) => (
        <Alert key={variant} variant={variant} title="Alert Title" description="This is an alert description." />
      ))}
    </View>
  ),
};

export const Content: Story = {
  render: () => (
    <View className="gap-4">
      <Alert title="Title only" />
      <Alert description="Description only, without an icon." icon={false} />
      <Alert icon={Gift} description="Another icon and a long description that continues on the next line." />
      <Alert title="Email archived" buttonText="Undo" onButtonPress={() => {}} />
    </View>
  ),
};
