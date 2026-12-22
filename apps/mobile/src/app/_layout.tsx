import '../global.css';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fonts, MobileUIProvider } from '@vacuumlabs/mobile-ui';
import { useFonts } from 'expo-font';
import { SplashScreen, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { useCSSVariable, useUniwind } from 'uniwind';

import { useSettings } from '../features/settings/store';
import { isClientPreview } from '../lib/audience';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { theme } = useUniwind();
  const statusBar = theme === 'dark' ? 'light' : 'dark';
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
        <StatusBar style={statusBar} />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: background },
            // iOS asks the screen again after every return to the app and would forget the color set above.
            statusBarStyle: statusBar,
          }}
        >
          {/* A client's build has only the list of prototypes and the prototypes themselves. */}
          <Stack.Protected guard={!isClientPreview && signedIn} redirectTo={isClientPreview ? '/prototypes' : '/sign-in'}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="expense/new" />
            <Stack.Screen name="expense/[id]" />
            <Stack.Screen name="catalog/[name]" />
          </Stack.Protected>
          <Stack.Protected guard={!isClientPreview && !signedIn} redirectTo={isClientPreview ? '/prototypes' : '/'}>
            <Stack.Screen name="sign-in" />
          </Stack.Protected>
          <Stack.Protected guard={!isClientPreview} redirectTo="/prototypes">
            <Stack.Screen name="compare" />
          </Stack.Protected>
        </Stack>
      </MobileUIProvider>
    </QueryClientProvider>
  );
}
