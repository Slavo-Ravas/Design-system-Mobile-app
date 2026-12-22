import { Badge, Empty, Icon, Item, Text } from '@vacuumlabs/mobile-ui';
import { router } from 'expo-router';
import { ChevronRight, Layers } from 'lucide-react-native';
import { View } from 'react-native';

import { prototypes } from '../features/prototypes';
import { isClientPreview } from '../lib/audience';
import { goBack } from '../lib/go-back';
import { Screen } from '../lib/screen';

/** Every prototype, one tap each. In a client's build it is the first screen and lists only the ones that are ready. */
export default function Prototypes() {
  const list = isClientPreview ? prototypes.filter((prototype) => prototype.ready) : prototypes;
  return (
    <Screen title="Prototypes" onBackPress={isClientPreview ? undefined : goBack}>
      {list.length === 0 ? (
        <Empty icon={Layers} title="No prototypes yet" description="They will appear here once they are ready to try." />
      ) : (
        <>
          <Text className="text-muted-foreground">Choose one to try. The data is made up and starts over when you close the app.</Text>
          <View className="gap-3">
            {list.map(({ name, title, description, start, ready }) => (
              <Item
                key={name}
                variant="outline"
                title={title}
                description={description}
                actions={ready ? <Icon as={ChevronRight} className="size-4" /> : <Badge variant="secondary" label="In progress" />}
                onPress={() => router.push(start)}
              />
            ))}
          </View>
        </>
      )}
    </Screen>
  );
}
