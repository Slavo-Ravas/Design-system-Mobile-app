import { Alert, TopBar, type TopBarProps } from '@vacuumlabs/mobile-ui';
import { type ReactNode, useState } from 'react';
import { KeyboardAvoidingView, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type ScreenProps = Omit<TopBarProps, 'scroll' | 'className'> & {
  /** Stays at the bottom, for example the main button of a form. */
  footer?: ReactNode;
  children: ReactNode;
};

/** Bar, scrolling content and a place for the main button. Moves above the keyboard. */
export function Screen({ footer, children, ...bar }: ScreenProps) {
  const [scrolled, setScrolled] = useState(false);
  const { bottom } = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView behavior="padding" className="flex-1 bg-background">
      <TopBar {...bar} scroll={scrolled} />
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-6 px-4 pt-4 pb-8"
        keyboardShouldPersistTaps="handled"
        scrollEventThrottle={32}
        onScroll={(event) => setScrolled(event.nativeEvent.contentOffset.y > 4)}
      >
        {children}
      </ScrollView>
      {footer && (
        <View className="px-4 pt-2" style={{ paddingBottom: Math.max(bottom, 16) }}>
          {footer}
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

/** The same message for every screen that could not load. */
export function LoadError({ onRetry }: { onRetry: () => void }) {
  return <Alert variant="error" title="Expenses did not load" description="Check your connection and try again." buttonText="Try again" onButtonPress={onRetry} />;
}
