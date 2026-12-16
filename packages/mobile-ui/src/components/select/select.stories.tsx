import type { Meta, StoryObj } from '@storybook/react-native';
import { Globe } from 'lucide-react-native';
import { type ComponentProps, useState } from 'react';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { Select } from './select';

export default { title: 'Components/Select', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

const options = [
  { value: 'sk', label: 'Slovakia' },
  { value: 'cz', label: 'Czechia' },
  { value: 'at', label: 'Austria', disabled: true },
];

function Example(props: Partial<ComponentProps<typeof Select>>) {
  const [value, setValue] = useState(props.value);
  return <Select options={options} placeholder="Choose a country" title="Country" {...props} value={value} onValueChange={setValue} />;
}

export const States: Story = {
  render: () => (
    <View className="gap-4">
      <Example />
      <Example value="sk" />
      <Example value="cz" icon={Globe} />
      <Example error />
      <Example disabled />
    </View>
  ),
};

export const Groups: Story = {
  render: () => (
    <Example
      options={[
        { label: 'Central Europe', options },
        { label: 'Elsewhere', options: Array.from({ length: 30 }, (_, i) => ({ value: `${i}`, label: `Country ${i + 1}` })) },
      ]}
    />
  ),
};
