import '../global.css';

import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { fonts } from '@vacuumlabs/mobile-ui';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Uniwind, useUniwind } from 'uniwind';

// Light is the default theme, whatever the phone is set to.
Uniwind.setTheme('light');

export default function RootLayout() {
  const { theme } = useUniwind();
  const [loaded] = useFonts(fonts);
  if (!loaded) return null;
  return (
    <GestureHandlerRootView style={styles.root}>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <BottomSheetModalProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({ root: { flex: 1 } });
