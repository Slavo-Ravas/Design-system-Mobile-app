import type { Meta, StoryObj } from '@storybook/react-native';

import { storyFrame } from '../../lib/story-frame';
import { Button } from '../button/button';
import { Text } from '../text/text';
import { Card } from './card';

export default { title: 'Components/Card', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Card title="Title Text" description="This is a card description." footer={<Button size="medium" buttonText="Continue" />}>
      <Text>Content</Text>
    </Card>
  ),
};

export const ContentOnly: Story = {
  render: () => (
    <Card>
      <Text>Content</Text>
    </Card>
  ),
};
