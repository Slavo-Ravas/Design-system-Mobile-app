import type { Meta, StoryObj } from '@storybook/react-native';
import { useState } from 'react';

import { storyFrame } from '../../lib/story-frame';
import { Switch } from './switch';
import { SwitchGroup } from './switch-group';

export default { title: 'Components/SwitchGroup', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const Default: Story = {
  render: function Render() {
    const [on, setOn] = useState(true);
    return (
      <SwitchGroup accessibilityLabel="Notifications">
        <Switch label="E-mail" checked={on} onCheckedChange={setOn} />
        <Switch label="SMS" checked={!on} onCheckedChange={() => setOn(!on)} />
      </SwitchGroup>
    );
  },
};
