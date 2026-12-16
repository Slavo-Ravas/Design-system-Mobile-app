import type { Meta, StoryObj } from '@storybook/react-native';
import { useState } from 'react';

import { storyFrame } from '../../lib/story-frame';
import { Checkbox } from './checkbox';
import { CheckboxGroup } from './checkbox-group';

export default { title: 'Components/CheckboxGroup', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const Default: Story = {
  render: function Render() {
    const [on, setOn] = useState(true);
    return (
      <CheckboxGroup accessibilityLabel="Notifications">
        <Checkbox label="E-mail" checked={on} onCheckedChange={setOn} />
        <Checkbox label="SMS" checked={!on} onCheckedChange={() => setOn(!on)} />
      </CheckboxGroup>
    );
  },
};
