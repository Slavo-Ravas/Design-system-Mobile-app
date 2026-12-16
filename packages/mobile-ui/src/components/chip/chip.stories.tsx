import type { Meta, StoryObj } from '@storybook/react-native';
import { Circle } from 'lucide-react-native';
import { useState } from 'react';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { Chip } from './chip';

export default { title: 'Components/Chip', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const Variants: Story = {
  render: function Render() {
    const [on, setOn] = useState(true);
    return (
      <View className="gap-4">
        {(['primary', 'secondary'] as const).map((variant) => (
          <View key={variant} className="flex-row gap-2">
            <Chip variant={variant} icon={Circle} label="On" selected={on} onSelectedChange={setOn} />
            <Chip variant={variant} icon={Circle} label="Off" selected={!on} onSelectedChange={() => setOn(!on)} />
            <Chip variant={variant} label="Disabled" selected={false} disabled onSelectedChange={setOn} />
          </View>
        ))}
      </View>
    );
  },
};

export const IconOnly: Story = {
  render: function Render() {
    const [on, setOn] = useState(true);
    return <Chip icon={Circle} accessibilityLabel="Favourites" selected={on} onSelectedChange={setOn} />;
  },
};
