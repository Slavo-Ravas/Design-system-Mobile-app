import type { Meta, StoryObj } from '@storybook/react-native';

import { storyFrame } from '../../lib/story-frame';
import { Accordion } from './accordion';

export default { title: 'Components/Accordion', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

const items = [
  { value: 'delivery', label: 'When will it arrive?', content: 'In two to three days.' },
  { value: 'returns', label: 'Can I return it?', content: 'Yes, within 14 days.' },
  { value: 'payment', label: 'How can I pay?', content: 'By card or Apple Pay.' },
];

export const OneOpen: Story = {
  render: () => <Accordion items={items} defaultOpen={['delivery']} />,
};

export const Multiple: Story = {
  render: () => <Accordion multiple items={items} defaultOpen={['delivery', 'returns']} />,
};
