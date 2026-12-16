import { Field, Icon, Input, Select, Textarea } from '@vacuumlabs/mobile-ui';
import { Circle } from 'lucide-react-native';
import { useState } from 'react';

import { CompareScreen } from '../../lib/compare-screen';

const addon = <Icon as={Circle} className="size-4" />;
const options = [
  { label: 'Select Label', options: [{ value: 'a', label: 'Select Item' }, { value: 'b', label: 'Another item' }, { value: 'c', label: 'Third item' }] },
  { label: 'Select Label 2', options: [{ value: 'd', label: 'Fourth item' }, { value: 'e', label: 'Disabled item', disabled: true }] },
];

/** Input, Field, Textarea and Select in the states Figma draws. */
export default function CompareForm() {
  const [value, setValue] = useState<string>();
  return (
    <CompareScreen>
      <Input accessibilityLabel="Default" placeholder="Placeholder" leftAddon={addon} rightAddon={addon} />
      <Input accessibilityLabel="Filled" defaultValue="Filled gjpqy ÁŽ" leftAddon={addon} rightAddon={addon} />
      <Input accessibilityLabel="Error" placeholder="Placeholder" error leftAddon={addon} rightAddon={addon} />
      <Input accessibilityLabel="Disabled" placeholder="Placeholder" disabled leftAddon={addon} rightAddon={addon} />
      <Field label="Label" description="This is an input description.">
        <Input placeholder="Placeholder" />
      </Field>
      <Field label="Label" errorText="This is an input description." linkText="Forgot your password?" onLinkPress={() => {}}>
        <Input placeholder="Placeholder" />
      </Field>
      <Textarea accessibilityLabel="Textarea" placeholder="Placeholder" />
      <Textarea accessibilityLabel="Textarea filled" defaultValue={'Filled\nsecond line\nthird line'} />
      <Select accessibilityLabel="Fruit" placeholder="Placeholder" options={options} value={value} onValueChange={setValue} />
      <Select accessibilityLabel="Fruit" placeholder="Placeholder" options={options} value="b" icon={Circle} onValueChange={setValue} />
      <Select accessibilityLabel="Fruit" placeholder="Placeholder" disabled options={options} onValueChange={setValue} />
    </CompareScreen>
  );
}
