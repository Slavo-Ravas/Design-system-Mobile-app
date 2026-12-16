import type { Meta, StoryObj } from '@storybook/react-native';
import { type ComponentProps, useState } from 'react';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { Switch } from './switch';

export default { title: 'Components/Switch', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

function Example(props: Partial<ComponentProps<typeof Switch>>) {
  const [checked, setChecked] = useState(props.checked ?? false);
  return <Switch label="Switch Text" {...props} checked={checked} onCheckedChange={setChecked} />;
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
      <Example description="This is a switch description." />
      <Example description="This is a switch description." controlPosition="right" />
      <Example description="This is a switch description." box checked />
      <Example description="This is a switch description." box controlPosition="right" />
      <Example label={undefined} accessibilityLabel="Without a visible label" />
    </View>
  ),
};
