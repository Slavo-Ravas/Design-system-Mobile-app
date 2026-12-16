import type { Meta, StoryObj } from '@storybook/react-native';
import { type ComponentProps, useState } from 'react';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { Checkbox } from './checkbox';

export default { title: 'Components/Checkbox', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

function Example(props: Partial<ComponentProps<typeof Checkbox>>) {
  const [checked, setChecked] = useState(props.checked ?? false);
  return <Checkbox label="Checkbox Text" {...props} checked={checked} onCheckedChange={setChecked} />;
}

/** Press and hold to see Pressed. */
export const States: Story = {
  render: () => (
    <View className="gap-6">
      <Example />
      <Example checked />
      <Example disabled />
      <Example checked disabled />
    </View>
  ),
};

export const Layouts: Story = {
  render: () => (
    <View className="gap-6">
      <Example description="This is a checkbox description." />
      <Example description="This is a checkbox description." controlPosition="right" />
      <Example description="This is a checkbox description." box checked />
      <Example description="This is a checkbox description." box controlPosition="right" />
      <Example label={undefined} accessibilityLabel="Without a visible label" />
    </View>
  ),
};
