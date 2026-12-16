import type { Meta, StoryObj } from '@storybook/react-native';
import { BadgeCheck, Settings, User } from 'lucide-react-native';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { Avatar } from '../avatar/avatar';
import { Button } from '../button/button';
import { ActionItem, ActionItemGroup, Item, ItemGroup, ItemMedia } from './item';

export default { title: 'Components/Item', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const Variants: Story = {
  render: () => (
    <View className="gap-4">
      {(['default', 'outline', 'muted'] as const).map((variant) => (
        <Item
          key={variant}
          variant={variant}
          title="Title"
          description="Description"
          media={<ItemMedia icon={BadgeCheck} boxed />}
          actions={<Button size="small" variant="outline" buttonText="Open" />}
        />
      ))}
    </View>
  ),
};

export const Small: Story = {
  render: () => <Item size="small" variant="outline" title="Title" description="Description" media={<ItemMedia icon={BadgeCheck} />} />,
};

export const Pressable: Story = {
  render: () => (
    <View className="gap-4">
      <Item variant="outline" title="Open profile" media={<Avatar fallbackText="JN" />} onPress={() => {}} />
      <Item variant="outline" title="Disabled" disabled onPress={() => {}} />
    </View>
  ),
};

export const Group: Story = {
  render: () => (
    <ItemGroup>
      <Item title="First" />
      <Item title="Second" />
      <Item title="Third" />
    </ItemGroup>
  ),
};

export const Actions: Story = {
  render: () => (
    <ActionItemGroup>
      <ActionItem icon={User} title="Profile" onPress={() => {}} />
      <ActionItem icon={Settings} title="Settings" onPress={() => {}} />
      <ActionItem icon={BadgeCheck} title="Disabled" disabled onPress={() => {}} />
    </ActionItemGroup>
  ),
};
