import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { Button } from '../button/button';
import { toast } from './toast';

export default { title: 'Components/Toast', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

const TYPES = ['default', 'success', 'info', 'warning', 'error', 'loading'] as const;

export const Types: Story = {
  render: () => (
    <View className="gap-4">
      {TYPES.map((type) => (
        <Button
          key={type}
          variant="outline"
          buttonText={type}
          onPress={() => toast({ type, title: 'Changes saved', description: 'Everyone in the team can see them.' })}
        />
      ))}
      <Button buttonText="Hide" onPress={() => toast.dismiss()} />
    </View>
  ),
};

export const WithAction: Story = {
  render: () => <Button buttonText="Delete" onPress={() => toast({ title: 'Message deleted', action: { label: 'Undo', onPress: () => {} } })} />,
};
