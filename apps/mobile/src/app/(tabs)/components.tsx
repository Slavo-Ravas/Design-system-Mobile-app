import { ActionItem, ActionItemGroup, Text } from '@vacuumlabs/mobile-ui';
import { router } from 'expo-router';
import { View } from 'react-native';

import { catalog } from '../../lib/catalog';
import { Screen } from '../../lib/screen';

export default function Components() {
  return (
    <Screen title="Library">
      <ActionItemGroup>
        <ActionItem title="Prototypes" onPress={() => router.push('/prototypes')} />
      </ActionItemGroup>
      {catalog.map(({ group, screens }) => (
        <View key={group} className="gap-3">
          <Text variant="large" role="heading">
            {group}
          </Text>
          <ActionItemGroup>
            {screens.map(({ name, title }) => (
              <ActionItem key={name} title={title} onPress={() => router.push({ pathname: '/catalog/[name]', params: { name } })} />
            ))}
          </ActionItemGroup>
        </View>
      ))}
    </Screen>
  );
}
