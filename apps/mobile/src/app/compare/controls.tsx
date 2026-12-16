import { Checkbox, RadioButton, RadioGroup, Switch } from '@vacuumlabs/mobile-ui';
import { useState } from 'react';

import { CompareScreen } from '../../lib/compare-screen';

/** Checkbox, RadioButton and Switch in the states Figma draws. */
export default function CompareControls() {
  const [on, setOn] = useState(true);
  const [off, setOff] = useState(false);
  const [radio, setRadio] = useState('a');
  const check = { label: 'Checkbox Text', description: 'This is a checkbox description.' };
  const toggle = { label: 'Switch Text', description: 'This is a switch description.' };
  const option = { label: 'Radio Button Text', description: 'This is a radio description.' };
  return (
    <CompareScreen>
      <Checkbox {...check} checked={on} onCheckedChange={setOn} />
      <Checkbox {...check} checked={off} onCheckedChange={setOff} controlPosition="right" />
      <Checkbox {...check} checked={on} onCheckedChange={setOn} box />
      <Checkbox {...check} checked disabled onCheckedChange={setOn} />
      <RadioGroup accessibilityLabel="Example" value={radio} onValueChange={setRadio}>
        <RadioButton value="a" {...option} />
        <RadioButton value="b" {...option} controlPosition="right" />
        <RadioButton value="a" {...option} box />
        <RadioButton value="b" {...option} box disabled />
      </RadioGroup>
      <Switch {...toggle} checked={on} onCheckedChange={setOn} />
      <Switch {...toggle} checked={off} onCheckedChange={setOff} controlPosition="right" />
      <Switch {...toggle} checked={on} onCheckedChange={setOn} box controlPosition="right" />
      <Switch {...toggle} checked={false} disabled onCheckedChange={setOff} box />
    </CompareScreen>
  );
}
