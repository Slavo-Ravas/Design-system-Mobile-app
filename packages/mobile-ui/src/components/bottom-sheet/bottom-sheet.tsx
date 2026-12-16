import {
  BottomSheetBackdrop,
  type BottomSheetBackdropProps,
  BottomSheetFooter as SheetFooter,
  type BottomSheetFooterProps as SheetFooterProps,
  BottomSheetModal,
  BottomSheetScrollView,
} from '@gorhom/bottom-sheet';
import { X } from 'lucide-react-native';
import { type PropsWithChildren, type ReactNode, useCallback, useEffect, useRef } from 'react';
import { BackHandler, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useResolveClassNames } from 'uniwind';

import { cn } from '../../lib/cn';
import { Button } from '../button/button';
import { Text } from '../text/text';
import { InSheetContext } from './in-sheet-context';

const SNAP_POINTS = { default: undefined, fullScreen: ['100%'], expandable: ['50%', '100%'] };

export type BottomSheetProps = {
  open: boolean;
  /** Called with `false` when the user closes the sheet by dragging, tapping outside, the close button or Back. */
  onOpenChange: (open: boolean) => void;
  /** Header with a close button. A sheet without it needs another visible way to close. */
  title?: string;
  /** `default` is as tall as its content. `expandable` opens halfway and can be dragged up. */
  variant?: 'default' | 'fullScreen' | 'expandable';
  /** Stays at the bottom while the content scrolls. Use BottomSheetFooter. */
  footer?: ReactNode;
  /** The small bar that shows the sheet can be dragged. */
  showDragger?: boolean;
  /** Read by screen readers on the close button. Translate it. */
  closeLabel?: string;
  children: ReactNode;
  /** Padding of the content. */
  className?: string;
};

export function BottomSheet({
  open,
  onOpenChange,
  title,
  variant = 'default',
  footer,
  showDragger = true,
  closeLabel = 'Close',
  children,
  className,
}: BottomSheetProps) {
  const sheet = useRef<BottomSheetModal>(null);
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const background = useResolveClassNames('rounded-t-2xl bg-background');
  const overlay = useResolveClassNames('bg-overlay');

  // Callbacks below must keep their identity, or the sheet would rebuild its parts on every render.
  const change = useRef(onOpenChange);
  useEffect(() => {
    change.current = onOpenChange;
  });
  const close = useCallback(() => change.current(false), []);

  useEffect(() => {
    if (!open) {
      sheet.current?.dismiss();
      return;
    }
    sheet.current?.present();
    // Without this, Back on Android would leave the screen and keep the sheet open.
    const back = BackHandler.addEventListener('hardwareBackPress', () => {
      close();
      return true;
    });
    return () => back.remove();
  }, [open, close]);

  const renderContainer = useCallback(
    ({ children: content }: PropsWithChildren) => (
      // Keeps VoiceOver inside the sheet.
      <View style={StyleSheet.absoluteFill} pointerEvents="box-none" accessibilityViewIsModal onAccessibilityEscape={close}>
        {content}
      </View>
    ),
    [close],
  );
  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        opacity={1}
        // The close button does the same and is easier to find with a screen reader.
        accessible={false}
        style={[props.style, overlay]}
      />
    ),
    [overlay],
  );
  const renderHandle = useCallback(
    () => (
      <View>
        {showDragger && (
          <View className="items-center pt-2 pb-2">
            <View className="h-1 w-24 rounded-full bg-muted" />
          </View>
        )}
        {title && (
          <View className="flex-row items-center gap-2 px-5 py-2.5">
            <Text variant="large" role="heading" className="flex-1">
              {title}
            </Text>
            <Button version="icon" size="small" variant="outline" leftIcon={X} accessibilityLabel={closeLabel} onPress={close} />
          </View>
        )}
      </View>
    ),
    [showDragger, title, closeLabel, close],
  );
  const renderFooter = useCallback(
    (props: SheetFooterProps) => (
      <SheetFooter {...props}>
        <View className="bg-background px-5" style={{ paddingBottom: Math.max(insets.bottom, 20) }}>
          {footer}
        </View>
      </SheetFooter>
    ),
    [footer, insets.bottom],
  );

  return (
    <BottomSheetModal
      ref={sheet}
      snapPoints={SNAP_POINTS[variant]}
      enableDynamicSizing={variant === 'default'}
      maxDynamicContentSize={height - insets.top - 24}
      topInset={insets.top}
      stackBehavior="push"
      keyboardBehavior="interactive"
      keyboardBlurBehavior="restore"
      onDismiss={close}
      // `true` would hide everything inside from VoiceOver.
      accessible={false}
      backgroundStyle={background}
      containerComponent={renderContainer}
      backdropComponent={renderBackdrop}
      handleComponent={renderHandle}
      footerComponent={footer ? renderFooter : undefined}
    >
      <BottomSheetScrollView
        enableFooterMarginAdjustment={Boolean(footer)}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: footer ? 0 : insets.bottom }}
      >
        <InSheetContext.Provider value>
          <View className={cn('gap-3 px-5 pt-2.5 pb-5', className)}>{children}</View>
        </InSheetContext.Provider>
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
}

export type BottomSheetFooterProps = {
  orientation?: 'horizontal' | 'vertical';
  /** One or two large Buttons. The main one comes last. */
  children: ReactNode;
};

/** Gives the buttons in a horizontal footer equal width. */
export function BottomSheetFooter({ orientation = 'horizontal', children }: BottomSheetFooterProps) {
  if (orientation === 'vertical') return <View className="gap-2">{children}</View>;
  return (
    <View className="flex-row gap-2">
      {(Array.isArray(children) ? children : [children]).filter(Boolean).map((child, index) => (
        <View key={index} className="flex-1">
          {child}
        </View>
      ))}
    </View>
  );
}
