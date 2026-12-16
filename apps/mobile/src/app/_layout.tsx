import '../global.css';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fonts, MobileUIProvider } from '@vacuumlabs/mobile-ui';
import { useFonts } from 'expo-font';
import { SplashScreen, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { useCSSVariable, useUniwind } from 'uniwind';

import { useSettings } from '../features/settings/store';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { theme } = useUniwind();
  const background = String(useCSSVariable('--color-background'));
  const [client] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: false, staleTime: 60_000 } } }));
  const signedIn = useSettings((state) => state.email !== null);
  const [loaded, fontError] = useFonts(fonts);
  const [remembered, setRemembered] = useState(useSettings.persist.hasHydrated());
  useEffect(() => useSettings.persist.onFinishHydration(() => setRemembered(true)), []);

  const ready = (loaded || fontError !== null) && remembered;
  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);
  if (!ready) return null;

  return (
    <QueryClientProvider client={client}>
      <MobileUIProvider>
        <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: background } }}>
          <Stack.Protected guard={signedIn} redirectTo="/sign-in">
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="expense/new" />
            <Stack.Screen name="expense/[id]" />
            <Stack.Screen name="catalog/[name]" />
          </Stack.Protected>
          <Stack.Protected guard={!signedIn} redirectTo="/">
            <Stack.Screen name="sign-in" />
          </Stack.Protected>
        </Stack>
      </MobileUIProvider>
    </QueryClientProvider>
  );
}
