import { CircleAlert, CircleCheck, Info, TriangleAlert } from 'lucide-react-native';
import { useEffect, useSyncExternalStore } from 'react';
import { AccessibilityInfo, Platform, Pressable, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { FadeInUp, FadeOutUp, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { cn } from '../../lib/cn';
import { Icon } from '../icon/icon';
import { Spinner } from '../spinner/spinner';
import { Text } from '../text/text';
import { toast, type ToastOptions, toastStore } from './toast';

const ICONS = { success: CircleCheck, info: Info, warning: TriangleAlert, error: CircleAlert } as const;

/** Part of MobileUIProvider. Draws the message above everything, sheets included. */
export function Toaster() {
  const shown = useSyncExternalStore(toastStore.subscribe, toastStore.get, toastStore.get);
  const { top } = useSafeAreaInsets();
  return (
    <View pointerEvents="box-none" style={{ top: top + 8 }} className="absolute inset-x-4">
      {shown && <Message key={shown.id} {...shown} />}
    </View>
  );
}

function Message({ id, title, description, type = 'default', action, duration }: ToastOptions & { id: number }) {
  const offset = useSharedValue(0);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let active = true;
    if (Platform.OS === 'ios') AccessibilityInfo.announceForAccessibility([title, description].filter(Boolean).join('. '));
    AccessibilityInfo.isScreenReaderEnabled().then((screenReader) => {
      const time = duration ?? (type === 'loading' ? Infinity : action ? 8000 : 4000);
      // Finding the message by swiping takes a while.
      if (active && time !== Infinity) timer = setTimeout(() => toast.dismiss(id), screenReader ? time * 4 : time);
    });
    return () => {
      active = false;
      clearTimeout(timer);
    };
    // A message never changes; a new one has a new id and a new component.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const pan = Gesture.Pan()
    .runOnJS(true)
    .activeOffsetY([-6, 6])
    .onUpdate((event) => offset.set(Math.min(0, event.translationY)))
    .onEnd((event) => {
      if (event.translationY < -24 || event.velocityY < -500) toast.dismiss(id);
      else offset.set(withSpring(0, { duration: 250, dampingRatio: 1 }));
    });
  const style = useAnimatedStyle(() => ({ transform: [{ translateY: offset.get() }] }));

  return (
    <Animated.View entering={FadeInUp.duration(220)} exiting={FadeOutUp.duration(160)}>
      <GestureDetector gesture={pan}>
        <Animated.View style={style}>
          <View
            accessibilityLiveRegion="polite"
            onAccessibilityEscape={() => toast.dismiss(id)}
            className="flex-row items-center gap-2 rounded-md border border-border bg-popover p-3.75 shadow-toast"
          >
            {type === 'loading' && <Spinner size={5} className="text-muted-foreground" />}
            {type !== 'default' && type !== 'loading' && <Icon as={ICONS[type]} className="size-5 text-popover-foreground" />}
            <View className="flex-1 gap-0.5">
              <Text variant="small" className="text-popover-foreground">
                {title}
              </Text>
              {description && <Text className="text-sm text-muted-foreground">{description}</Text>}
            </View>
            {action && (
              <Pressable
                role="button"
                hitSlop={12}
                onPress={() => {
                  action.onPress();
                  toast.dismiss(id);
                }}
                className={cn(
                  'min-h-6 justify-center rounded px-2 active:opacity-60',
                  action.variant === 'secondary' ? 'bg-secondary' : 'bg-primary',
                )}
              >
                <Text className={cn('font-sans-medium text-xs', action.variant === 'secondary' ? 'text-secondary-foreground' : 'text-primary-foreground')}>
                  {action.label}
                </Text>
              </Pressable>
            )}
          </View>
        </Animated.View>
      </GestureDetector>
    </Animated.View>
  );
}
