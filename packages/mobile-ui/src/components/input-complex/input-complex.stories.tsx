import type { Meta, StoryObj } from '@storybook/react-native';
import { useState } from 'react';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { InputCheck } from '../input/input-addons';
import { InputComplex } from './input-complex';

export default { title: 'Components/InputComplex', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const Default: Story = {
  render: function Render() {
    const [text, setText] = useState('');
    return <InputComplex label="Name" value={text} onChangeText={setText} />;
  },
};

export const WithAddons: Story = {
  render: () => (
    <View className="gap-4">
      <InputComplex label="Phone" prefix="+421" defaultValue="900 123 456" rightAddon={<InputCheck />} />
      <InputComplex label="Amount" suffix="€" defaultValue="120" />
    </View>
  ),
};

export const States: Story = {
  render: () => (
    <View className="gap-4">
      <InputComplex label="Disabled" disabled />
      <InputComplex label="Disabled" disabled defaultValue="Filled" />
      <InputComplex label="Error" error defaultValue="jana@" />
    </View>
  ),
};
