import { useLocalSearchParams } from 'expo-router';
import { type ComponentRef, type ReactNode, useEffect, useRef } from 'react';
import { ScrollView } from 'react-native';
import { Uniwind } from 'uniwind';

/** Base of the screens under /compare. `?theme=dark` in the link switches the theme, `?y=800` scrolls down. */
export function CompareScreen({ children }: { children: ReactNode }) {
  const { theme, y } = useLocalSearchParams<{ theme?: string; y?: string }>();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  useEffect(() => {
    if (theme === 'dark' || theme === 'light') Uniwind.setTheme(theme);
  }, [theme]);
  useEffect(() => {
    const timer = setTimeout(() => scroll.current?.scrollTo({ y: Number(y ?? 0), animated: false }), 600);
    return () => clearTimeout(timer);
  }, [y]);
  return (
    <ScrollView ref={scroll} className="flex-1 bg-background" contentContainerClassName="gap-3 px-4 py-16" keyboardShouldPersistTaps="handled">
      {children}
    </ScrollView>
  );
}
