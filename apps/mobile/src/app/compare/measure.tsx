/* eslint-disable react/jsx-key -- the keys are the Figma ids next to the elements */
import {
  Accordion, ActionItem, ActionItemGroup, Alert, Avatar, AvatarGroup, Badge, BadgeNumber, Blockquote, BottomNavigation, Button, ButtonGroup,
  Calendar, Card, Checkbox, CheckboxGroup, Chip, Code, Combobox, DatePicker, Divider, Empty, Field, FieldSeparator, FloatingButton, Icon, InlineCode,
  Input, InputAddonButton, InputButtonGroup, InputComplex, InputOTP, Item, ItemGroup, ItemMedia, List, Pagination, Progress, RadioButton,
  RadioGroup, ScrollArea, SearchBar, SearchInput, SearchTopBar, Select, Skeleton, Slider, Switch, SwitchGroup, Table, Tabs, Text, Textarea,
  TimePicker, TimePresets, Toggle, ToggleGroup, TopBar,
} from '@vacuumlabs/mobile-ui';
import { ArrowUpRight, BadgeCheck, Bold, Circle, FolderOpen, Plus, TrafficCone } from 'lucide-react-native';
import { useLocalSearchParams } from 'expo-router';
import { Fragment, type ReactElement, useEffect, useRef } from 'react';
import { ScrollView, View } from 'react-native';
import { Uniwind } from 'uniwind';

import { type Measured, measureTree, report } from '../../lib/measure';

const no = () => {};
const photo = require('../../../assets/images/icon.png') as number;
const B = { buttonText: 'Button' };
const check = { label: 'Checkbox Text', description: 'This is a checkbox description.', onCheckedChange: no };
const toggle = { label: 'Switch Text', description: 'This is a switch description.', onCheckedChange: no };
const radio = { label: 'Radio Button Text', description: 'This is a radio description.' };
const options = [{ value: 'a', label: 'Placeholder' }];
const alert = { title: 'Alert Title', description: 'This is an alert description.' };
const group = [1, 2, 3, 4, 5].map(() => ({ buttonText: 'Button', onPress: no }));
const plus = { icon: Plus, accessibilityLabel: 'Add', onPress: no };
const item = { title: 'Item title', description: 'Item description goes here', media: <ItemMedia icon={FolderOpen} boxed />, actions: <Button size="medium" variant="outline" buttonText="Action" /> };
const avatars = [1, 2, 3].map(() => ({ source: photo, fallbackText: 'CN' }));
const bold = ['a', 'b', 'c'].map((value) => ({ value, icon: Bold, accessibilityLabel: value }));
const tabs = [{ value: 'a', label: 'Tabs Text' }, { value: 'b', label: 'Tabs Text' }];
const complex = { label: 'Label' };
const code = { value: '', onValueChange: no, accessibilityLabel: 'Code' };
const Radio = ({ on, ...rest }: { on: boolean; box?: boolean; controlPosition?: 'left' | 'right' }) => (
  <RadioGroup accessibilityLabel="r" value={on ? 'a' : 'b'} onValueChange={no}><RadioButton value="a" {...radio} {...rest} /></RadioGroup>
);

/** Figma layer, width it has there (0 = its own), and our component in the same variant. */
const specimens: [string, number, ReactElement][] = [
  ['37:930', 0, <Button size="medium" {...B} />], ['37:1658', 343, <Button {...B} />], ['37:1616', 0, <Button size="small" {...B} />],
  ['60:103', 0, <Button size="medium" loading {...B} />], ['60:106', 343, <Button loading {...B} />], ['60:109', 0, <Button size="small" loading {...B} />],
  ['46:189', 0, <Button version="icon" size="medium" leftIcon={Circle} accessibilityLabel="a" />],
  ['18672:198807', 0, <Button version="icon" size="small" leftIcon={Circle} accessibilityLabel="a" />],
  ['18672:202554', 0, <Button version="icon" leftIcon={Circle} accessibilityLabel="a" />],
  ['37:932', 0, <Button size="medium" variant="secondary" {...B} />], ['37:1661', 343, <Button variant="secondary" {...B} />],
  ['37:1475', 0, <Button size="medium" variant="destructive" {...B} />], ['37:1477', 0, <Button size="medium" variant="outline" {...B} />],
  ['37:1494', 0, <Button size="medium" variant="ghost" {...B} />], ['60:244', 0, <Button size="medium" variant="link" {...B} />],
  ['23:1001', 0, <Badge label="Badge" />], ['26:170', 0, <Badge variant="secondary" label="Badge" />], ['26:181', 0, <Badge variant="outline" label="Badge" />],
  ['18435:7511', 0, <Badge variant="verified" label="Verified" />], ['20954:1323', 0, <Badge variant="info" label="Badge" />],
  ['20939:31838', 0, <Badge variant="success" label="Badge" />], ['20939:31844', 0, <Badge variant="pending" label="Badge" />],
  ['26:185', 0, <Badge variant="error" label="Badge" />], ['17100:10135', 0, <BadgeNumber badgeText={8} />],
  ['17100:10153', 0, <BadgeNumber variant="outline" badgeText={8} />], ['20939:31894', 0, <BadgeNumber variant="verified" badgeText={8} />],
  ['21:986', 343, <Alert {...alert} />], ['20954:2822', 343, <Alert variant="info" {...alert} />], ['20952:5279', 343, <Alert variant="success" {...alert} />],
  ['20952:5322', 343, <Alert variant="warning" {...alert} />], ['17096:4415', 343, <Alert variant="error" {...alert} />],
  ['46:110', 219, <Checkbox {...check} checked />], ['18692:38825', 219, <Checkbox {...check} checked controlPosition="right" />],
  ['18684:181660', 251, <Checkbox {...check} checked box />], ['46:111', 219, <Checkbox {...check} checked={false} />],
  ['18692:38831', 251, <Checkbox {...check} checked box controlPosition="right" />],
  ['65:324', 202, <Radio on={false} />], ['18692:35734', 226, <Radio on={false} box controlPosition="right" />], ['65:325', 202, <Radio on />],
  ['17118:1400', 226, <Radio on box />],
  ['428:1425', 320, <Switch {...toggle} checked={false} />], ['17119:18448', 320, <Switch {...toggle} checked={false} box />],
  ['428:1431', 320, <Switch {...toggle} checked />], ['17119:18469', 320, <Switch {...toggle} checked box controlPosition="right" />],
  ['18672:226416', 373, <Input leftAddon={<Icon as={Circle} className="size-4" />} rightAddon={<Icon as={Circle} className="size-4" />} placeholder="Placeholder" />],
  ['18677:10525', 373, <Input leftAddon={<Icon as={Circle} className="size-4" />} rightAddon={<Icon as={Circle} className="size-4" />} defaultValue="Placeholder" />],
  ['18672:226424', 373, <Input leftAddon={<Icon as={Circle} className="size-4" />} rightAddon={<Icon as={Circle} className="size-4" />} placeholder="Placeholder" error />],
  ['18672:226530', 373, <Input leftAddon={<Icon as={Circle} className="size-4" />} rightAddon={<Icon as={Circle} className="size-4" />} placeholder="Placeholder" disabled />],
  ['182:59', 380, <Textarea placeholder="Placeholder" />], ['17382:151258', 380, <Textarea placeholder="Placeholder" error />],
  ['183:327', 380, <Textarea defaultValue="Placeholder" />], ['183:75', 380, <Textarea placeholder="Placeholder" disabled />],
  ['18684:15221', 433, <Field label="Label" description="This is an input description."><Input placeholder="Placeholder" /></Field>],
  ['18692:40259', 433, <Field label="Label" errorText="This is an input description."><Input placeholder="Placeholder" /></Field>],
  ['18692:40391', 382, <FieldSeparator text="Field Separator" />],
  ['345:11529', 200, <Select placeholder="Placeholder" options={options} onValueChange={no} />],
  ['17408:2507', 200, <Select value="a" options={options} onValueChange={no} />],
  ['345:11528', 200, <Select placeholder="Placeholder" disabled options={options} onValueChange={no} />],
  ['17374:183180', 420, <Card title="Title Text" description="This is a card description." footer={<View className="h-17 w-full" />}><View className="h-17" /></Card>],
  ['20939:42715', 375, <TopBar title="Title" onBackPress={no} />], ['20939:43856', 375, <TopBar title="Title" left={<Avatar size={8} fallbackText="CN" />} />],
  ['20880:8984', 375, <BottomNavigation value="" onValueChange={no} items={['1', '2', '3', '4', '5'].map((value) => ({ value, label: 'Label', icon: TrafficCone }))} />],
  ['22:1330', 360, <Accordion items={['a', 'b', 'c', 'd'].map((value) => ({ value, label: 'Trigger Text', content: 'x' }))} />],
  ['23:994', 0, <Avatar size={12} source={photo} fallbackText="CN" />], ['17100:83054', 0, <Avatar size={12} fallbackText="CN" />],
  ['17378:86687', 0, <Avatar size={10} fallbackText="CN" />], ['17378:86690', 0, <Avatar size={8} fallbackText="CN" />],
  ['17379:199112', 0, <Avatar size={6} fallbackText="CN" />], ['17379:199118', 0, <Avatar size={5} fallbackText="CN" />],
  ['17100:83077', 0, <AvatarGroup size={12} avatars={avatars} />],
  ['20937:20967', 0, <FloatingButton buttonText="Button" onPress={no} />], ['20937:20972', 0, <FloatingButton buttonText="Button" disabled onPress={no} />],
  ['20937:20982', 0, <FloatingButton leftIcon={Circle} accessibilityLabel="a" onPress={no} />],
  ['18672:224263', 0, <ButtonGroup variant="outline" buttons={[...group, plus]} />], ['18672:224276', 0, <ButtonGroup variant="default" buttons={[...group, plus]} />],
  ['18672:224270', 0, <ButtonGroup variant="secondary" buttons={[...group, plus]} />],
  ['18672:224274', 0, <ButtonGroup variant="outline" orientation="vertical" buttons={[...group, group[0]!]} />],
  ['18672:224272', 0, <ButtonGroup variant="default" orientation="vertical" buttons={[...group, group[0]!]} />],
  ['18707:209305', 360, <InputButtonGroup placeholder="Type something" startButton={group[0]} />],
  ['18707:209304', 360, <InputButtonGroup placeholder="Type something" startButton={group[0]} endButton={group[0]} />],
  ['18707:209303', 360, <InputButtonGroup placeholder="Type something" endButton={group[0]} />],
  ['18399:35017', 341.5, <TimePresets accessibilityLabel="t" times={['9:00', '9:30', '10:00']} onValueChange={no} />],
  ['18399:35016', 341.5, <TimePresets accessibilityLabel="t" value="9:00" times={['9:00', '9:30', '10:00']} onValueChange={no} />],
  ['334:4050', 240, <DatePicker placeholder="Pick a date" onValueChange={no} />],
  ['18403:6198', 240, <DatePicker placeholder="Pick a date" iconPosition="right" onValueChange={no} />],
  ['334:4049', 240, <DatePicker placeholder="Pick a date" disabled onValueChange={no} />],
  ['18415:7493', 150, <TimePicker value="10:30" onValueChange={no} />],
  ['18684:28064', 219, <CheckboxGroup accessibilityLabel="g">{[0, 1, 0, 0, 0, 1].map((d, i) => <Checkbox key={i} {...check} checked description={d ? check.description : undefined} />)}</CheckboxGroup>],
  ['18684:180466', 320, <SwitchGroup accessibilityLabel="g">{[0, 1, 0, 0, 0, 0].map((d, i) => <Switch key={i} {...toggle} checked={!!d} />)}</SwitchGroup>],
  ['21034:1093', 0, <Chip icon={Circle} label="Text" selected={false} onSelectedChange={no} />],
  ['21034:1102', 0, <Chip variant="secondary" icon={Circle} label="Text" selected={false} onSelectedChange={no} />],
  ['21034:1105', 0, <Chip icon={Circle} label="Text" selected onSelectedChange={no} />],
  ['21034:1114', 0, <Chip variant="secondary" icon={Circle} label="Text" selected onSelectedChange={no} />],
  ['430:4113', 228, <Combobox value="x" options={[{ value: 'x', label: 'Placeholder', avatar: { source: photo, fallbackText: 'C' } }]} onValueChange={no} />],
  ['18672:2962', 308, <Empty icon={FolderOpen} title="No projects yet" description="Lorem ipsum dolor sit amet, consectetur adipiscing elit interdum hendrerit ex vitae sodales donec nullam"><Button size="medium" leftIcon={Plus} buttonText="Create project" /><Button size="medium" variant="ghost" rightIcon={ArrowUpRight} buttonText="Learn more" /></Empty>],
  ['20975:15193', 0, <InputAddonButton variant="secondary" buttonText="Button" onPress={no} />], ['20975:15279', 0, <InputAddonButton variant="ghost" buttonText="Button" onPress={no} />],
  ['20975:15361', 0, <InputAddonButton variant="outline" buttonText="Button" onPress={no} />],
  ['20987:1358', 343, <InputComplex {...complex} />], ['20987:1423', 343, <InputComplex {...complex} defaultValue="Placeholder" />],
  ['20987:1407', 343, <InputComplex {...complex} disabled />], ['20987:1439', 343, <InputComplex {...complex} defaultValue="Placeholder" disabled />],
  ['20987:1286', 343, <InputComplex {...complex} error />],
  ['81:140', 0, <InputOTP {...code} />], ['17378:823', 0, <InputOTP {...code} variant="withSpacing" />], ['17378:676', 0, <InputOTP {...code} variant="simple" />],
  ['81:142', 0, <InputOTP {...code} value="12" variant="withSeparator" />],
  ['18672:6323', 460, <Item {...item} />], ['18672:198608', 460, <Item variant="outline" {...item} />], ['18672:198628', 460, <Item variant="muted" {...item} />],
  ['18672:198687', 460, <Item size="small" {...item} />],
  ['18672:218279', 0, <ItemMedia icon={FolderOpen} boxed={false} />], ['18672:6044', 0, <ItemMedia icon={FolderOpen} boxed />], ['18672:6052', 0, <ItemMedia image={photo} />],
  ['18672:218304', 0, <AvatarGroup size={8} avatars={avatars} />],
  ['18672:218902', 460, <ItemGroup>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Item key={i} {...item} media={<Avatar size={8} fallbackText="" source={photo} />} actions={<Button version="icon" size="medium" variant="ghost" leftIcon={Plus} accessibilityLabel="a" />} />)}</ItemGroup>],
  ['20981:20551', 335, <ActionItem icon={BadgeCheck} title="Item title" onPress={no} />],
  ['20981:20757', 335, <ActionItemGroup>{[0, 1, 2, 3, 4, 5, 6].map((i) => <ActionItem key={i} icon={BadgeCheck} title="Item title" onPress={no} />)}</ActionItemGroup>],
  ['208:1701', 345, <Pagination showLabels page={2} pageCount={10} onPageChange={no} />], ['296:4741', 400, <Progress percent={75} accessibilityLabel="p" />],
  ['18597:81811', 192, <ScrollArea className="h-72"><Text variant="small">Tags</Text></ScrollArea>],
  ['20964:9863', 375, <SearchBar value="" onChangeText={no} placeholder="Placeholder" actionText="Cancel" />], ['20964:15833', 375, <SearchBar value="" onChangeText={no} placeholder="Placeholder" onBackPress={no} />],
  ['20964:9894', 375, <SearchTopBar scroll value="" onChangeText={no} placeholder="Placeholder" actionText="Cancel" />],
  ['20964:10807', 373, <SearchInput value="" onChangeText={no} placeholder="Placeholder" />],
  ['64:249', 206, <Skeleton />], ['295:463', 334, <Skeleton variant="card" />], ['296:2', 222, <Skeleton variant="text" />],
  ['64:176', 400, <Slider accessibilityLabel="s" value={62.5} onValueChange={no} />], ['17382:13107', 400, <Slider accessibilityLabel={['a', 'b']} value={[25, 75]} onValueChange={no} />],
  ['325:388', 918, <Table getRowKey={(r: { id: string }) => r.id} caption="Caption text" rows={['1', '2', '3', '4', '5', '6'].map((id) => ({ id }))} columns={['a', 'b', 'c', 'd', 'e'].map((key) => ({ key, label: 'Head Text', cell: () => 'Table Cell Text' }))} />],
  ['183:539', 343, <Tabs items={tabs} value="a" onValueChange={no} />], ['21033:11759', 375, <Tabs variant="underlined" items={tabs} value="a" onValueChange={no} />],
  ['124:26', 0, <Toggle icon={Bold} toggleText="Text" pressed={false} onPressedChange={no} />], ['124:24', 0, <Toggle icon={Bold} toggleText="Text" pressed onPressedChange={no} />],
  ['132:1021', 0, <Toggle variant="outline" icon={Bold} toggleText="Text" pressed={false} onPressedChange={no} />], ['132:1025', 0, <Toggle variant="outline" icon={Bold} toggleText="Text" pressed onPressedChange={no} />],
  ['132:1067', 0, <Toggle size="sm" icon={Bold} toggleText="Text" pressed={false} onPressedChange={no} />], ['132:1103', 0, <Toggle size="lg" icon={Bold} toggleText="Text" pressed={false} onPressedChange={no} />],
  ['132:946', 0, <ToggleGroup accessibilityLabel="g" options={bold} onValueChange={no} />], ['18707:214049', 388, <ToggleGroup width="fill" accessibilityLabel="g" options={bold} onValueChange={no} />],
  ['26:245', 162, <Blockquote text="This is blockquote" />], ['26:281', 138, <List items={['This is a list', 'This is a list', 'This is a list']} />],
  ['37:58', 0, <InlineCode text="This is a text" />], ['40:330', 573, <Code text={'import { Button } from "@/components/ui/button"\n\nexport'} />],
  ['17921:45929', 248, <Calendar value={new Date(2025, 0, 10)} onValueChange={no} />],
  ['118:2689', 100, <Divider />],
];

/** Draws every component at its Figma size and sends what the phone really drew to a local comparison script. `?theme=dark`. */
export default function Measure() {
  const { theme = 'light', n } = useLocalSearchParams<{ theme?: 'light' | 'dark'; n?: string }>();
  const refs = useRef<Record<string, unknown>>({});
  useEffect(() => {
    Uniwind.setTheme(theme);
    const timer = setTimeout(() => {
      const all: Record<string, Measured[]> = {};
      for (const [id] of specimens) all[id] = measureTree(refs.current[id]);
      void report(theme, all);
    }, 4000);
    return () => clearTimeout(timer);
  }, [theme, n]);
  return (
    <ScrollView className="bg-background" contentContainerClassName="gap-4 py-16">
      <ScrollView horizontal>
        <View className="gap-4">
          {specimens.map(([id, width, element]) => (
            <View key={id} ref={(node) => { refs.current[id] = node; }} collapsable={false} style={width ? { width, alignSelf: 'flex-start' } : { alignSelf: 'flex-start' }}>
              <Fragment>{element}</Fragment>
            </View>
          ))}
        </View>
      </ScrollView>
    </ScrollView>
  );
}
