import type { Meta, StoryObj } from '@storybook/react-native';

import { storyFrame } from '../../lib/story-frame';
import { List } from './list';

export default { title: 'Components/List', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => <List items={['Choose a plan', 'Invite your team', 'Start the first project, which can also have a name long enough for two lines']} />,
};
