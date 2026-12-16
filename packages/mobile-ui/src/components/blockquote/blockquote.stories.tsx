import type { Meta, StoryObj } from '@storybook/react-native';

import { storyFrame } from '../../lib/story-frame';
import { Blockquote } from './blockquote';

export default { title: 'Components/Blockquote', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => <Blockquote text="Good design is as little design as possible." />,
};
