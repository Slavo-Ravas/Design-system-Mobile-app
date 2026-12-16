import type { Meta, StoryObj } from '@storybook/react-native';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { Input } from '../input/input';
import { Select } from '../select/select';
import { Textarea } from '../textarea/textarea';
import { Field } from './field';

export default { title: 'Components/Field', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const States: Story = {
  render: () => (
    <View className="gap-6">
      <Field label="Email" description="We never share it.">
        <Input placeholder="name@company.com" />
      </Field>
      <Field label="Password" linkText="Forgot your password?" onLinkPress={() => {}}>
        <Input secureTextEntry />
      </Field>
      <Field label="Email" errorText="Enter an email with @.">
        <Input defaultValue="name" />
      </Field>
      <Field label="Disabled" disabled>
        <Input placeholder="Placeholder" />
      </Field>
    </View>
  ),
};

export const OtherControls: Story = {
  render: () => (
    <View className="gap-6">
      <Field label="Message">
        <Textarea placeholder="Write something" />
      </Field>
      <Field label="Country" errorText="Choose a country.">
        <Select placeholder="Choose" options={[{ value: 'sk', label: 'Slovakia' }]} onValueChange={() => {}} />
      </Field>
    </View>
  ),
};
