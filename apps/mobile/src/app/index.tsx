import { BottomSheetModal, BottomSheetTextInput, BottomSheetView } from '@gorhom/bottom-sheet';
import { FlashList } from '@shopify/flash-list';
import { SpikeBox } from '@vacuumlabs/mobile-ui';
import { Check } from 'lucide-react-native';
import { useRef } from 'react';
import { Text, View } from 'react-native';
import { Uniwind, useUniwind } from 'uniwind';

const rows = Array.from({ length: 500 }, (_, i) => `Row ${i + 1}`);

// TEMPORARY stack check. Replaced by the real app in step 6 of PLAN.md.
export default function StackCheck() {
  const sheet = useRef<BottomSheetModal>(null);
  const { theme } = useUniwind();
  return (
    <View className="flex-1 gap-3 bg-white p-4 dark:bg-neutral-950">
      <SpikeBox label={`Theme: ${theme}`} onPress={() => Uniwind.setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <SpikeBox label="Open sheet" onPress={() => sheet.current?.present()} />
      <Check color="gray" />
      <FlashList
        data={rows}
        renderItem={({ item }) => <Text className="py-3 font-[Geist_400Regular] text-base text-black dark:text-white">{item}</Text>}
      />
      <BottomSheetModal ref={sheet} snapPoints={['40%']} keyboardBehavior="interactive">
        <BottomSheetView className="p-4">
          <BottomSheetTextInput placeholder="Type here" accessibilityLabel="Test input" />
        </BottomSheetView>
      </BottomSheetModal>
    </View>
  );
}
