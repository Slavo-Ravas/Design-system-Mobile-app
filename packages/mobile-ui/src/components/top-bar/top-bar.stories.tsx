import type { Meta, StoryObj } from '@storybook/react-native';
import { Download, Trash2 } from 'lucide-react-native';

import { storyFrame } from '../../lib/story-frame';
import { TopBar } from './top-bar';

export default { title: 'Components/TopBar', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

const none = () => {};

export const Default: Story = { render: () => <TopBar title="Title" onBackPress={none} /> };
export const SupportedText: Story = { render: () => <TopBar title="Title" supportedText="Supported text" onBackPress={none} /> };
export const ActionLink: Story = { render: () => <TopBar title="Title" onBackPress={none} actionText="Action" onActionPress={none} /> };
export const ActionButtons: Story = {
  render: () => (
    <TopBar
      title="A long title that does not fit"
      onBackPress={none}
      actionButtons={[
        { icon: Download, accessibilityLabel: 'Download', onPress: none },
        { icon: Trash2, accessibilityLabel: 'Delete', onPress: none },
      ]}
    />
  ),
};
export const Scroll: Story = { render: () => <TopBar title="Title" onBackPress={none} scroll /> };
