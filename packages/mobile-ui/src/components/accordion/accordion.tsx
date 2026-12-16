import { ChevronDown } from 'lucide-react-native';
import { type ReactNode, useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { cn } from '../../lib/cn';
import { useFocus } from '../../lib/use-focus';
import { Icon } from '../icon/icon';
import { Text } from '../text/text';

export type AccordionItem = { value: string; label: string; content: ReactNode };

export type AccordionProps = {
  items: AccordionItem[];
  /** Values of the items that start open. */
  defaultOpen?: string[];
  /** Lets more than one item stay open. */
  multiple?: boolean;
  className?: string;
};

export function Accordion({ items, defaultOpen = [], multiple = false, className }: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <View className={className}>
      {items.map((item) => {
        const isOpen = open.includes(item.value);
        const others = multiple ? open.filter((value) => value !== item.value) : [];
        return <Row key={item.value} {...item} open={isOpen} onPress={() => setOpen(isOpen ? others : [...others, item.value])} />;
      })}
    </View>
  );
}

function Row({ label, content, open, onPress }: AccordionItem & { open: boolean; onPress: () => void }) {
  const [focused, focusProps] = useFocus({});
  const progress = useSharedValue(open ? 1 : 0);
  const height = useSharedValue<number | null>(null);
  // Reanimated skips the movement by itself when reduced motion is on.
  useEffect(() => {
    progress.set(withTiming(open ? 1 : 0, { duration: 200 }));
  }, [open, progress]);

  const panel = useAnimatedStyle(() => {
    const full = height.get();
    // Before the first measurement an open item is simply as tall as its content.
    if (full === null) return { height: progress.get() > 0 ? 'auto' : 0, opacity: 1 };
    return { height: full * progress.get(), opacity: progress.get() };
  });
  const chevron = useAnimatedStyle(() => ({ transform: [{ rotate: `${progress.get() * 180}deg` }] }));

  return (
    <View className="border-b border-border">
      <Pressable
        {...focusProps}
        role="button"
        accessibilityState={{ expanded: open }}
        needsOffscreenAlphaCompositing
        onPress={onPress}
        className={cn('flex-row items-center gap-4 rounded-md pt-4 pb-3.75 active:opacity-60', focused && 'ring-3 ring-focus-ring')}
      >
        <Text variant="small" className="flex-1">
          {label}
        </Text>
        <Animated.View style={chevron}>
          <Icon as={ChevronDown} className="size-4 text-muted-foreground" />
        </Animated.View>
      </Pressable>
      <Animated.View
        style={[{ overflow: 'hidden' }, panel]}
        accessibilityElementsHidden={!open}
        importantForAccessibility={open ? 'auto' : 'no-hide-descendants'}
        pointerEvents={open ? 'auto' : 'none'}
      >
        <View className="pb-4" onLayout={(event) => height.set(event.nativeEvent.layout.height)}>
          {typeof content === 'string' ? <Text className="text-sm">{content}</Text> : content}
        </View>
      </Animated.View>
    </View>
  );
}
