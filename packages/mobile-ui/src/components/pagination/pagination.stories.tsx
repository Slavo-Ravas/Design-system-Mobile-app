import type { Meta, StoryObj } from '@storybook/react-native';
import { useState } from 'react';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { Pagination } from './pagination';

export default { title: 'Components/Pagination', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const Default: Story = {
  render: function Render() {
    const [page, setPage] = useState(5);
    return (
      <View className="gap-4">
        <Pagination page={page} pageCount={10} onPageChange={setPage} />
        <Pagination showLabels page={page} pageCount={10} onPageChange={setPage} />
      </View>
    );
  },
};

export const Disabled: Story = {
  render: () => <Pagination disabled page={1} pageCount={3} onPageChange={() => {}} />,
};
