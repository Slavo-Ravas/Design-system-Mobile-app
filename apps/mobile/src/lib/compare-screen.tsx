import { useLocalSearchParams } from 'expo-router';
import { type ReactNode, useEffect } from 'react';
import { ScrollView } from 'react-native';
import { Uniwind } from 'uniwind';

/** Base of the screens under /compare. `?theme=dark` in the link switches the theme. */
export function CompareScreen({ children }: { children: ReactNode }) {
  const { theme } = useLocalSearchParams<{ theme?: string }>();
  useEffect(() => {
    if (theme === 'dark' || theme === 'light') Uniwind.setTheme(theme);
  }, [theme]);
  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="gap-3 px-4 py-16" keyboardShouldPersistTaps="handled">
      {children}
    </ScrollView>
  );
}
