import type { Meta, StoryObj } from '@storybook/react-native';
import { type ComponentProps, useState } from 'react';

import { storyFrame } from '../../lib/story-frame';
import { Button } from '../button/button';
import { Input } from '../input/input';
import { Text } from '../text/text';
import { BottomSheet, BottomSheetFooter } from './bottom-sheet';

export default { title: 'Components/BottomSheet', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

function Example({ children, ...props }: Partial<ComponentProps<typeof BottomSheet>>) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button buttonText="Open" onPress={() => setOpen(true)} />
      <BottomSheet title="Title Text" {...props} open={open} onOpenChange={setOpen}>
        {children ?? <Text>Content</Text>}
      </BottomSheet>
    </>
  );
}

const buttons = [
  <Button key="cancel" variant="outline" buttonText="Cancel" />,
  <Button key="submit" buttonText="Submit" />,
];

export const Default: Story = { render: () => <Example footer={<BottomSheetFooter>{buttons}</BottomSheetFooter>} /> };
export const VerticalFooter: Story = {
  render: () => <Example footer={<BottomSheetFooter orientation="vertical">{buttons}</BottomSheetFooter>} />,
};
export const FullScreen: Story = { render: () => <Example variant="fullScreen" /> };
export const Expandable: Story = { render: () => <Example variant="expandable" title={undefined} /> };
export const WithoutDragger: Story = { render: () => <Example showDragger={false} /> };
export const WithInput: Story = {
  render: () => (
    <Example>
      <Input accessibilityLabel="Name" placeholder="The sheet moves above the keyboard" />
    </Example>
  ),
};
