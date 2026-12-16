import type { Meta, StoryObj } from '@storybook/react-native';
import { Bold, Italic, Underline } from 'lucide-react-native';
import { useState } from 'react';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { Toggle } from './toggle';
import { ToggleGroup } from './toggle-group';

export default { title: 'Components/Toggle', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const Variants: Story = {
  render: function Render() {
    const [on, setOn] = useState(true);
    return (
      <View className="gap-4">
        {(['default', 'outline'] as const).map((variant) => (
          <View key={variant} className="flex-row items-center gap-2">
            {(['sm', 'default', 'lg'] as const).map((size) => (
              <Toggle key={size} variant={variant} size={size} icon={Bold} toggleText="Bold" pressed={on} onPressedChange={setOn} />
            ))}
          </View>
        ))}
      </View>
    );
  },
};

export const IconOnly: Story = {
  render: function Render() {
    const [on, setOn] = useState(true);
    return (
      <View className="flex-row gap-2">
        <Toggle icon={Bold} accessibilityLabel="Bold" pressed={on} onPressedChange={setOn} />
        <Toggle disabled icon={Bold} accessibilityLabel="Bold" pressed={false} onPressedChange={setOn} />
      </View>
    );
  },
};

export const GroupOne: Story = {
  render: function Render() {
    const [view, setView] = useState('day');
    return (
      <ToggleGroup
        accessibilityLabel="View"
        options={[
          { value: 'day', toggleText: 'Day' },
          { value: 'week', toggleText: 'Week' },
        ]}
        value={view}
        onValueChange={setView}
      />
    );
  },
};

export const GroupMore: Story = {
  render: function Render() {
    const [style, setStyle] = useState<string[]>(['bold']);
    return (
      <ToggleGroup
        multiple
        width="fill"
        accessibilityLabel="Text style"
        options={[
          { value: 'bold', icon: Bold, accessibilityLabel: 'Bold' },
          { value: 'italic', icon: Italic, accessibilityLabel: 'Italic' },
          { value: 'underline', icon: Underline, accessibilityLabel: 'Underline' },
        ]}
        value={style}
        onValueChange={setStyle}
      />
    );
  },
};
