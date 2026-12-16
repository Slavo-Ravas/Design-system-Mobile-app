import '../global.css';

import { fonts, MobileUIProvider } from '@vacuumlabs/mobile-ui';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Uniwind, useUniwind } from 'uniwind';

// Light is the default theme, whatever the phone is set to.
Uniwind.setTheme('light');

export default function RootLayout() {
  const { theme } = useUniwind();
  const [loaded] = useFonts(fonts);
  if (!loaded) return null;
  return (
    <MobileUIProvider>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false }} />
    </MobileUIProvider>
  );
}
