import type { Meta, StoryObj } from '@storybook/react-native';
import { useState } from 'react';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { InputOTP } from './input-otp';

export default { title: 'Components/InputOTP', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const Variants: Story = {
  render: function Render() {
    const [code, setCode] = useState('123');
    return (
      <View className="gap-4">
        {(['digitsOnly', 'simple', 'withSeparator', 'withSpacing'] as const).map((variant) => (
          <InputOTP key={variant} variant={variant} accessibilityLabel="Code" value={code} onValueChange={setCode} />
        ))}
      </View>
    );
  },
};

export const FourDigits: Story = {
  render: function Render() {
    const [code, setCode] = useState('');
    return <InputOTP length={4} accessibilityLabel="PIN" value={code} onValueChange={setCode} />;
  },
};

export const States: Story = {
  render: () => (
    <View className="gap-4">
      <InputOTP disabled accessibilityLabel="Code" value="12" onValueChange={() => {}} />
      <InputOTP error accessibilityLabel="Code" value="123456" onValueChange={() => {}} />
    </View>
  ),
};
