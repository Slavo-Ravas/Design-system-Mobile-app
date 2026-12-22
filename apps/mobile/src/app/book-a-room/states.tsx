import { Item, ItemGroup } from '@vacuumlabs/mobile-ui';
import { router } from 'expo-router';

import { states } from '../../features/book-a-room/states';
import { goBack } from '../../lib/go-back';
import { Screen } from '../../lib/screen';

/** The prototype's first screen: every screen, variant and state, one tap each. */
export default function States() {
  return (
    <Screen title="All states" onBackPress={goBack}>
      <ItemGroup className="-mx-4">
        {states.map((state) => (
          <Item key={state.title} title={state.title} description={state.description} onPress={() => router.push(state.href)} />
        ))}
      </ItemGroup>
    </Screen>
  );
}
