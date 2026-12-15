import type { Meta, StoryObj } from '@storybook/react-native';
import { ArrowRight, Circle, Send } from 'lucide-react-native';
import { View } from 'react-native';

import { Text } from '../text/text';
import { Button } from './button';

const VARIANTS = ['default', 'secondary', 'destructive', 'outline', 'ghost', 'link'] as const;
const ICON_VARIANTS = ['default', 'secondary', 'destructive', 'outline', 'ghost'] as const;
const SIZES = ['large', 'medium', 'small'] as const;

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { buttonText: 'Button', size: 'large', variant: 'default' },
  argTypes: {
    size: { control: 'select', options: SIZES },
    variant: { control: 'select', options: VARIANTS },
    leftIcon: { control: false },
    rightIcon: { control: false },
  },
  decorators: [
    (Story) => (
      <View className="flex-1 bg-background p-4">
        <Story />
      </View>
    ),
  ],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj;

export const Playground: Story = {};
export const Disabled: Story = { args: { disabled: true } };
export const Loading: Story = { args: { loading: true } };

export const Variants: Story = {
  render: () => (
    <View className="items-center gap-4">
      {VARIANTS.map((variant) => (
        <Button key={variant} size="medium" variant={variant} buttonText={variant} />
      ))}
    </View>
  ),
};

export const Sizes: Story = {
  render: () => (
    <View className="gap-4">
      {SIZES.map((size) => (
        <View key={size} className={size === 'large' ? '' : 'items-center'}>
          <Button size={size} buttonText={size} />
        </View>
      ))}
    </View>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <View className="items-center gap-4">
      <Button size="medium" variant="outline" buttonText="Send" leftIcon={Send} />
      <Button size="medium" variant="outline" buttonText="Learn more" rightIcon={ArrowRight} />
      <Button size="medium" variant="outline" buttonText="Please wait" rightIcon={ArrowRight} loading />
    </View>
  ),
};

/** Every variant in Default, Disabled and Loading. Press and hold to see Pressed. */
export const States: Story = {
  render: () => (
    <View className="gap-4">
      {VARIANTS.map((variant) => (
        <View key={variant} className="flex-row gap-2">
          <Button size="small" variant={variant} buttonText="Button" />
          <Button size="small" variant={variant} buttonText="Button" disabled />
          <Button size="small" variant={variant} buttonText="Button" loading />
        </View>
      ))}
    </View>
  ),
};

export const IconOnly: Story = {
  render: () => (
    <View className="gap-4">
      {ICON_VARIANTS.map((variant) => (
        <View key={variant} className="flex-row items-center gap-4">
          {SIZES.map((size) => (
            <Button key={size} version="icon" size={size} variant={variant} leftIcon={Circle} accessibilityLabel="Example" />
          ))}
          <Button version="icon" size="medium" variant={variant} leftIcon={Circle} accessibilityLabel="Example" disabled />
          <Button version="icon" size="medium" variant={variant} leftIcon={Circle} accessibilityLabel="Example" loading />
        </View>
      ))}
    </View>
  ),
};

export const LongText: Story = {
  render: () => (
    <View className="gap-2">
      <Text variant="muted">The button grows instead of cutting the text off.</Text>
      <Button buttonText="Potvrdiť objednávku a pokračovať na výber spôsobu doručenia" leftIcon={Send} />
    </View>
  ),
};
