import type { Meta, StoryObj } from '@storybook/react-native';

import { storyFrame } from '../../lib/story-frame';
import { Text } from '../text/text';
import { ScrollArea } from './scroll-area';

export default { title: 'Components/ScrollArea', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

const versions = Array.from({ length: 20 }, (_, index) => `Version 1.${20 - index}`);

export const Vertical: Story = {
  render: () => (
    <ScrollArea className="h-72" contentClassName="gap-2">
      {versions.map((version) => (
        <Text key={version}>{version}</Text>
      ))}
    </ScrollArea>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <ScrollArea orientation="horizontal" contentClassName="gap-4">
      {versions.map((version) => (
        <Text key={version}>{version}</Text>
      ))}
    </ScrollArea>
  ),
};
