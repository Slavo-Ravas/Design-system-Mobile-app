import type { Meta, StoryObj } from '@storybook/react-native';
import { useState } from 'react';

import { storyFrame } from '../../lib/story-frame';
import { Tabs } from './tabs';

export default { title: 'Components/Tabs', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

const items = [
  { value: 'all', label: 'All' },
  { value: 'unread', label: 'Unread', badge: 3 },
  { value: 'archive', label: 'Archive', disabled: true },
];

export const Default: Story = {
  render: function Render() {
    const [tab, setTab] = useState('all');
    return <Tabs items={items} value={tab} onValueChange={setTab} />;
  },
};

export const Underlined: Story = {
  render: function Render() {
    const [tab, setTab] = useState('all');
    return <Tabs variant="underlined" items={items} value={tab} onValueChange={setTab} />;
  },
};
