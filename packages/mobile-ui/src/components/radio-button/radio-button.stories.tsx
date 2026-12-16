import type { Meta, StoryObj } from '@storybook/react-native';
import { type ReactNode, useState } from 'react';

import { storyFrame } from '../../lib/story-frame';
import { RadioButton, RadioGroup } from './radio-button';

export default { title: 'Components/RadioButton', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

function Group({ children, disabled }: { children: ReactNode; disabled?: boolean }) {
  const [value, setValue] = useState('a');
  return (
    <RadioGroup accessibilityLabel="Plan" value={value} onValueChange={setValue} disabled={disabled}>
      {children}
    </RadioGroup>
  );
}

export const Default: Story = {
  render: () => (
    <Group>
      <RadioButton value="a" label="Starter" />
      <RadioButton value="b" label="Pro" description="This is a radio description." />
      <RadioButton value="c" label="On the right" controlPosition="right" />
      <RadioButton value="d" label="Disabled" disabled />
    </Group>
  ),
};

export const Box: Story = {
  render: () => (
    <Group>
      <RadioButton value="a" box label="Starter" description="For small teams." />
      <RadioButton value="b" box label="Pro" description="For growing teams." />
    </Group>
  ),
};

export const DisabledGroup: Story = {
  render: () => (
    <Group disabled>
      <RadioButton value="a" label="Starter" />
      <RadioButton value="b" label="Pro" />
    </Group>
  ),
};
