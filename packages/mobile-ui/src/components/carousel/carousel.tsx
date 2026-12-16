import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react-native';
import { Children, type ComponentRef, type ReactNode, useRef, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { cn } from '../../lib/cn';
import { Button } from '../button/button';
import { Text } from '../text/text';

const GAP = 16;

export type CarouselProps = {
  /** CarouselItems. */
  children: ReactNode;
  /** How many slides are visible at once. */
  itemsPerView?: 1 | 2 | 3;
  orientation?: 'horizontal' | 'vertical';
  /** Height of the window. Needed only for a vertical carousel. */
  height?: number;
  /** Arrows under the slides. Swiping works with or without them. */
  showButtons?: boolean;
  /** Text under the slides. Return an empty text to hide it. Translate it. */
  formatPosition?: (current: number, total: number) => string;
  /** Read by screen readers. Translate them. */
  previousLabel?: string;
  nextLabel?: string;
  className?: string;
};

export function Carousel({
  children,
  itemsPerView = 1,
  orientation = 'horizontal',
  height = 320,
  showButtons = true,
  formatPosition = (current, total) => `Slide ${current} of ${total}`,
  previousLabel = 'Previous slide',
  nextLabel = 'Next slide',
  className,
}: CarouselProps) {
  const slides = Children.toArray(children);
  const horizontal = orientation === 'horizontal';
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const reducedMotion = useReducedMotion();
  const [width, setWidth] = useState(0);
  const [index, setIndex] = useState(0);

  const size = ((horizontal ? width : height) - GAP * (itemsPerView - 1)) / itemsPerView;
  const lastIndex = Math.max(0, slides.length - itemsPerView);
  const go = (next: number) => {
    const offset = next * (size + GAP);
    scroll.current?.scrollTo({ [horizontal ? 'x' : 'y']: offset, animated: !reducedMotion });
    setIndex(next);
  };
  const position = formatPosition(index + 1, lastIndex + 1);

  return (
    <View className={cn('gap-2', className)}>
      <View onLayout={(event) => setWidth(event.nativeEvent.layout.width)} style={horizontal ? undefined : { height }}>
        {width > 0 && (
          <ScrollView
            ref={scroll}
            horizontal={horizontal}
            nestedScrollEnabled
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            decelerationRate="fast"
            snapToInterval={size + GAP}
            disableIntervalMomentum
            onMomentumScrollEnd={({ nativeEvent: { contentOffset } }) => {
              const next = Math.round((horizontal ? contentOffset.x : contentOffset.y) / (size + GAP));
              setIndex(Math.min(lastIndex, Math.max(0, next)));
            }}
            contentContainerStyle={{ gap: GAP }}
          >
            {slides.map((slide, i) => (
              <View key={i} style={horizontal ? { width: size } : { height: size }}>
                {slide}
              </View>
            ))}
          </ScrollView>
        )}
      </View>
      {(showButtons || position !== '') && (
        <View className="min-h-9 flex-row items-center justify-between gap-2">
          {showButtons && (
            <Button
              version="icon"
              size="small"
              variant="outline"
              leftIcon={horizontal ? ArrowLeft : ArrowUp}
              accessibilityLabel={previousLabel}
              disabled={index === 0}
              onPress={() => go(index - 1)}
            />
          )}
          <Text accessibilityLiveRegion="polite" className="flex-1 text-center text-sm text-muted-foreground">
            {position}
          </Text>
          {showButtons && (
            <Button
              version="icon"
              size="small"
              variant="outline"
              leftIcon={horizontal ? ArrowRight : ArrowDown}
              accessibilityLabel={nextLabel}
              disabled={index === lastIndex}
              onPress={() => go(index + 1)}
            />
          )}
        </View>
      )}
    </View>
  );
}

/** One slide: a rounded card that clips the picture inside. */
export function CarouselItem({ children, className }: { children: ReactNode; className?: string }) {
  return <View className={cn('grow overflow-hidden rounded-xl border border-border bg-card', className)}>{children}</View>;
}
