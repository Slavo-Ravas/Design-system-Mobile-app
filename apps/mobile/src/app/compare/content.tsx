import {
  Accordion,
  ActionItem,
  AspectRatio,
  Avatar,
  AvatarGroup,
  BadgeNumber,
  Blockquote,
  Button,
  Code,
  Empty,
  FieldSeparator,
  InlineCode,
  Item,
  ItemGroup,
  ItemMedia,
  List,
  Progress,
  Skeleton,
  Text,
} from '@vacuumlabs/mobile-ui';
import { BadgeCheck, FolderOpen, Plus } from 'lucide-react-native';
import { View } from 'react-native';

import { CompareScreen } from '../../lib/compare-screen';

const numbers = ['default', 'secondary', 'outline', 'verified', 'success', 'pending', 'error', 'info'] as const;
const photo = require('../../../assets/images/icon.png') as number;

/** Accordion, Avatar, Badge Number, Progress, Skeleton, Item, Empty and text blocks. */
export default function CompareContent() {
  return (
    <CompareScreen>
      <Accordion
        defaultOpen={['a']}
        items={[
          { value: 'a', label: 'Trigger Text', content: 'This is an accordion content.' },
          { value: 'b', label: 'Trigger Text', content: 'Second' },
        ]}
      />
      <View className="flex-row items-center gap-2">
        {([12, 10, 8, 6, 5] as const).map((size) => (
          <Avatar key={size} size={size} fallbackText="CN" />
        ))}
        <AvatarGroup avatars={[{ source: photo, fallbackText: 'A' }, { fallbackText: 'CN' }, { fallbackText: 'CN' }]} />
      </View>
      <View className="flex-row gap-2">
        {numbers.map((variant) => (
          <BadgeNumber key={variant} variant={variant} badgeText={8} />
        ))}
        <BadgeNumber badgeText={120} />
      </View>
      <Progress percent={50} accessibilityLabel="Uploading" />
      <FieldSeparator text="Field Separator" />
      <Skeleton />
      <ItemGroup>
        <Item
          size="small"
          media={<ItemMedia icon={FolderOpen} />}
          title="Item title"
          description="Item description goes here"
          actions={<Button size="small" variant="outline" buttonText="Action" />}
        />
        <Item size="small" variant="muted" media={<Avatar size={8} fallbackText="CN" />} title="Item title" description="Muted" />
      </ItemGroup>
      <ActionItem icon={BadgeCheck} title="Item title" onPress={() => {}} />
      <ActionItem icon={BadgeCheck} title="Item title" disabled onPress={() => {}} />
      <Empty icon={FolderOpen} title="No projects yet" description="Lorem ipsum dolor sit amet, consectetur adipiscing elit.">
        <Button size="medium" leftIcon={Plus} buttonText="Create project" />
      </Empty>
      <Blockquote text="This is blockquote" />
      <List items={['This is a list', 'This is a list']} />
      <InlineCode text="This is a text" />
      <Code text={'import { Button } from "@vacuumlabs/mobile-ui";\n<Button buttonText="Save" />'} />
      <AspectRatio ratio="16:9" className="items-center justify-center">
        <Text variant="muted">16:9</Text>
      </AspectRatio>
    </CompareScreen>
  );
}
