import { BottomSheetModal, BottomSheetTextInput, BottomSheetView } from '@gorhom/bottom-sheet';
import { FlashList } from '@shopify/flash-list';
import { Button, Text } from '@vacuumlabs/mobile-ui';
import { router } from 'expo-router';
import { useRef } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Uniwind, useUniwind } from 'uniwind';

const rows = Array.from({ length: 500 }, (_, i) => `Row ${i + 1}`);

// TEMPORARY stack check. Replaced by the real app in step 6 of PLAN.md.
export default function StackCheck() {
  const sheet = useRef<BottomSheetModal>(null);
  const { theme } = useUniwind();
  return (
    <View className="flex-1 bg-background p-4">
      <SafeAreaView style={{ flex: 1, gap: 12 }}>
        <Button buttonText={`Theme: ${theme}`} onPress={() => Uniwind.setTheme(theme === 'dark' ? 'light' : 'dark')} />
        <Button variant="outline" buttonText="Open sheet" onPress={() => sheet.current?.present()} />
        <Button variant="secondary" buttonText="Compare Button" onPress={() => router.push('/compare/button')} />
        <FlashList data={rows} renderItem={({ item }) => <Text className="py-3">{item}</Text>} />
      </SafeAreaView>
      <BottomSheetModal ref={sheet} snapPoints={['40%']} enableDynamicSizing={false} keyboardBehavior="interactive" keyboardBlurBehavior="restore">
        <BottomSheetView style={{ padding: 16 }}>
          <BottomSheetTextInput placeholder="Type here" accessibilityLabel="Test input" />
        </BottomSheetView>
      </BottomSheetModal>
    </View>
  );
}
