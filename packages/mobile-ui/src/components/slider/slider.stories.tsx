import type { Meta, StoryObj } from '@storybook/react-native';
import { useState } from 'react';

import { storyFrame } from '../../lib/story-frame';
import { Slider } from './slider';

export default { title: 'Components/Slider', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const One: Story = {
  render: function Render() {
    const [value, setValue] = useState(60);
    return <Slider accessibilityLabel="Volume" value={value} onValueChange={setValue} />;
  },
};

export const Range: Story = {
  render: function Render() {
    const [value, setValue] = useState<[number, number]>([100, 350]);
    return (
      <Slider
        accessibilityLabel={['Lowest price', 'Highest price']}
        min={0}
        max={500}
        step={10}
        formatValue={(price) => `${price} €`}
        value={value}
        onValueChange={setValue}
      />
    );
  },
};

export const Disabled: Story = {
  render: () => <Slider disabled accessibilityLabel="Volume" value={40} onValueChange={() => {}} />,
};
