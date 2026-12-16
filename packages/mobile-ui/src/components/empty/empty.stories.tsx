import type { Meta, StoryObj } from '@storybook/react-native';
import { FolderOpen } from 'lucide-react-native';

import { storyFrame } from '../../lib/story-frame';
import { Button } from '../button/button';
import { Empty } from './empty';

export default { title: 'Components/Empty', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const WithAction: Story = {
  render: () => (
    <Empty icon={FolderOpen} title="No projects yet" description="Create the first one and invite your team.">
      <Button size="medium" buttonText="Create project" />
    </Empty>
  ),
};

export const TextOnly: Story = {
  render: () => <Empty title="Nothing found" description="Try a different word." />,
};
