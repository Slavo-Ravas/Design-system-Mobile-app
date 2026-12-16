import type { Meta, StoryObj } from '@storybook/react-native';

import { storyFrame } from '../../lib/story-frame';
import { Code, InlineCode } from './code';

export default { title: 'Components/Code', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const Inline: Story = {
  render: () => <InlineCode text="npm install" />,
};

export const Block: Story = {
  render: () => <Code text={'const total = items.reduce((sum, item) => sum + item.price, 0);\nshow(total);'} />,
};
