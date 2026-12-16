import { Empty, TopBar } from '@vacuumlabs/mobile-ui';
import { useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { catalog } from '../../lib/catalog';
import { goBack } from '../../lib/go-back';

const screens = catalog.flatMap((group) => group.screens);

export default function CatalogScreen() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const screen = screens.find((s) => s.name === name);
  return (
    <View className="flex-1 bg-background">
      <TopBar title={screen?.title ?? 'Not found'} onBackPress={goBack} scroll />
      {screen ? <screen.component /> : <Empty title="This screen does not exist" />}
    </View>
  );
}
