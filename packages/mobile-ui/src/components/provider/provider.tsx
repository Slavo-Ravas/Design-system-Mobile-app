import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { type ReactNode, useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { OpenSheetContext } from '../bottom-sheet/sheet-context';

/** Wrap the whole app in this once. Bottom Sheet and Select do not open without it. */
export function MobileUIProvider({ children }: { children: ReactNode }) {
  const [openSheets, setOpenSheets] = useState(0);
  const reportOpen = useCallback(() => {
    setOpenSheets((count) => count + 1);
    return () => setOpenSheets((count) => count - 1);
  }, []);
  const covered = openSheets > 0;
  return (
    <GestureHandlerRootView style={styles.fill}>
      <OpenSheetContext.Provider value={reportOpen}>
        <BottomSheetModalProvider>
          {/* Screen readers stay inside an open sheet. The sheets themselves are drawn outside this view. */}
          <View
            style={styles.fill}
            accessibilityElementsHidden={covered}
            importantForAccessibility={covered ? 'no-hide-descendants' : 'auto'}
          >
            {children}
          </View>
        </BottomSheetModalProvider>
      </OpenSheetContext.Provider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({ fill: { flex: 1 } });
