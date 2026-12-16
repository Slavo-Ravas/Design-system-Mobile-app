import {
  ButtonGroup,
  CheckboxGroup,
  Checkbox,
  Chip,
  FloatingButton,
  InputButtonGroup,
  Pagination,
  Slider,
  Switch,
  SwitchGroup,
  Tabs,
  toast,
  Toggle,
  ToggleGroup,
  Button,
  type ToastOptions,
} from '@vacuumlabs/mobile-ui';
import { Bold, Circle, Italic, Plus, Underline } from 'lucide-react-native';
import { useState } from 'react';
import { View } from 'react-native';

import { CompareScreen } from '../../lib/compare-screen';

const noop = () => {};
const toasts = ['default', 'success', 'info', 'warning', 'error', 'loading'] as const satisfies ToastOptions['type'][];

/** Chip, Tabs, Toggle, groups of buttons, Slider, Pagination and Toast. */
export default function CompareActions() {
  const [tab, setTab] = useState('a');
  const [on, setOn] = useState(true);
  const [align, setAlign] = useState<string[]>(['b']);
  const [volume, setVolume] = useState(62);
  const [range, setRange] = useState<[number, number]>([25, 75]);
  const [page, setPage] = useState(2);
  const tabs = [
    { value: 'a', label: 'Tabs Text' },
    { value: 'b', label: 'Tabs Text', badge: 3 },
    { value: 'c', label: 'Disabled', disabled: true },
  ];
  return (
    <CompareScreen>
      <View className="flex-row flex-wrap gap-2">
        {(['primary', 'secondary'] as const).map((variant) =>
          [on, !on].map((selected, index) => (
            <Chip key={`${variant}${index}`} variant={variant} selected={selected} icon={Circle} label="Text" onSelectedChange={() => setOn(!on)} />
          ))
        )}
      </View>
      <Tabs items={tabs} value={tab} onValueChange={setTab} />
      <Tabs variant="underlined" items={tabs} value={tab} onValueChange={setTab} />
      <View className="flex-row flex-wrap items-center gap-2">
        {(['sm', 'default', 'lg'] as const).map((size) => (
          <Toggle key={size} size={size} icon={Bold} toggleText="Text" pressed={on} onPressedChange={setOn} />
        ))}
        <Toggle variant="outline" icon={Bold} toggleText="Text" pressed={!on} onPressedChange={() => setOn(!on)} />
        <Toggle variant="outline" icon={Bold} accessibilityLabel="Bold" disabled pressed={false} onPressedChange={noop} />
      </View>
      <ToggleGroup
        multiple
        width="fill"
        accessibilityLabel="Style"
        value={align}
        onValueChange={setAlign}
        options={[
          { value: 'b', icon: Bold, accessibilityLabel: 'Bold' },
          { value: 'i', icon: Italic, accessibilityLabel: 'Italic' },
          { value: 'u', icon: Underline, accessibilityLabel: 'Underline' },
        ]}
      />
      {(['outline', 'default', 'secondary'] as const).map((variant) => (
        <ButtonGroup
          key={variant}
          variant={variant}
          buttons={[
            { buttonText: 'Button', onPress: noop },
            { buttonText: 'Button 2', onPress: noop },
            { icon: Plus, accessibilityLabel: 'Add', onPress: noop },
          ]}
        />
      ))}
      <InputButtonGroup
        accessibilityLabel="Web"
        placeholder="Type something"
        startButton={{ buttonText: 'Button', onPress: noop }}
        endButton={{ icon: Plus, accessibilityLabel: 'Add', onPress: noop }}
      />
      <View className="flex-row items-center gap-4">
        <FloatingButton buttonText="Button" leftIcon={Plus} onPress={noop} />
        <FloatingButton leftIcon={Plus} accessibilityLabel="Add" onPress={noop} />
        <FloatingButton leftIcon={Plus} accessibilityLabel="Add" disabled onPress={noop} />
      </View>
      <Slider accessibilityLabel="Volume" value={volume} onValueChange={setVolume} />
      <Slider accessibilityLabel={['From', 'To']} value={range} onValueChange={setRange} />
      <CheckboxGroup accessibilityLabel="News">
        <Checkbox label="E-mail" checked={on} onCheckedChange={setOn} />
        <Checkbox label="SMS" checked={!on} onCheckedChange={() => setOn(!on)} />
      </CheckboxGroup>
      <SwitchGroup accessibilityLabel="Alerts">
        <Switch label="E-mail" checked={on} onCheckedChange={setOn} />
      </SwitchGroup>
      <Pagination page={page} pageCount={10} onPageChange={setPage} />
      <Pagination showLabels page={page} pageCount={10} onPageChange={setPage} />
      {toasts.map((type) => (
        <Button
          key={type}
          size="small"
          variant="outline"
          buttonText={`Toast ${type}`}
          onPress={() => toast({ type, title: 'Title Text', description: 'Description', action: { label: 'Undo', onPress: noop } })}
        />
      ))}
    </CompareScreen>
  );
}
