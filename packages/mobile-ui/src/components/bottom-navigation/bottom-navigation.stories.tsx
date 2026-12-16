import type { Meta, StoryObj } from '@storybook/react-native';
import { Bell, House, Settings, User } from 'lucide-react-native';
import { useState } from 'react';

import { storyFrame } from '../../lib/story-frame';
import { BottomNavigation } from './bottom-navigation';

export default { title: 'Components/BottomNavigation', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

const items = [
  { value: 'home', label: 'Home', icon: House },
  { value: 'news', label: 'News', icon: Bell },
  { value: 'profile', label: 'Profile', icon: User },
  { value: 'settings', label: 'Settings', icon: Settings, disabled: true },
];

function Example({ showLabel }: { showLabel?: boolean }) {
  const [value, setValue] = useState('home');
  return <BottomNavigation items={items} value={value} onValueChange={setValue} showLabel={showLabel} />;
}

export const Default: Story = { render: () => <Example /> };
export const WithoutLabels: Story = { render: () => <Example showLabel={false} /> };
