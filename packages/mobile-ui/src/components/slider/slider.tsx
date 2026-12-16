import { useState } from 'react';
import { View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

import { cn } from '../../lib/cn';

type Single = { value: number; onValueChange: (value: number) => void; accessibilityLabel: string };
type Range = {
  /** Two values choose a range. */
  value: [number, number];
  onValueChange: (value: [number, number]) => void;
  /** Names of both ends, for example "Lowest price" and "Highest price". */
  accessibilityLabel: [string, string];
};

export type SliderProps = (Single | Range) & {
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  /** Turns a value into text for screen readers, for example `20 €`. */
  formatValue?: (value: number) => string;
  className?: string;
};

const THUMB = 16;
const TOUCH = 48;

export function Slider({ min = 0, max = 100, step = 1, disabled = false, formatValue = String, className, ...props }: SliderProps) {
  const [width, setWidth] = useState(0);
  const [dragged, setDragged] = useState<number | null>(null);
  const values = Array.isArray(props.value) ? props.value : [props.value];
  const names = Array.isArray(props.accessibilityLabel) ? props.accessibilityLabel : [props.accessibilityLabel];
  const isRange = values.length === 2;

  const change = (index: number, raw: number) => {
    const low = isRange && index === 1 ? (values[0] ?? min) : min;
    const high = isRange && index === 0 ? (values[1] ?? max) : max;
    const stepped = min + Math.round((raw - min) / step) * step;
    const next = Math.min(high, Math.max(low, Number(stepped.toFixed(6))));
    if (next === values[index]) return;
    if (Array.isArray(props.value)) (props as Range).onValueChange(index === 0 ? [next, props.value[1]] : [props.value[0], next]);
    else (props as Single).onValueChange(next);
  };

  const travel = Math.max(1, width - THUMB);
  const toValue = (x: number) => min + (Math.min(travel, Math.max(0, x - THUMB / 2)) / travel) * (max - min);
  const toX = (value: number) => ((value - min) / (max - min)) * travel;
  const nearest = (x: number) => {
    const [first = min, second] = values;
    if (second === undefined) return 0;
    const raw = toValue(x);
    if (first === second) return raw > first ? 1 : 0;
    return Math.abs(raw - first) <= Math.abs(raw - second) ? 0 : 1;
  };

  // The whole strip reacts, so the small thumb is easy to catch. Up and down still scrolls the page.
  const pan = Gesture.Pan()
    .runOnJS(true)
    .enabled(!disabled)
    .activeOffsetX([-4, 4])
    .failOffsetY([-12, 12])
    .onStart((event) => {
      const index = nearest(event.x - event.translationX);
      setDragged(index);
      change(index, toValue(event.x));
    })
    .onUpdate((event) => dragged !== null && change(dragged, toValue(event.x)))
    .onFinalize(() => setDragged(null));
  const tap = Gesture.Tap()
    .runOnJS(true)
    .enabled(!disabled)
    .onEnd((event) => change(nearest(event.x), toValue(event.x)));

  const start = isRange ? toX(values[0] ?? min) + THUMB / 2 : 0;
  const end = toX(values[values.length - 1] ?? min) + THUMB / 2;

  return (
    <GestureDetector gesture={Gesture.Race(pan, tap)}>
      <View
        collapsable={false}
        needsOffscreenAlphaCompositing
        onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
        className={cn('h-control w-full justify-center', disabled && 'opacity-50', className)}
      >
        <View className="h-1.5 overflow-hidden rounded-full bg-muted">
          {width > 0 && <View style={{ marginLeft: start, width: end - start }} className="h-full bg-primary" />}
        </View>
        {width > 0 &&
          values.map((value, index) => (
            <View
              key={index}
              accessible
              role="slider"
              accessibilityRole="adjustable"
              accessibilityLabel={names[index]}
              accessibilityValue={{ min, max, now: value, text: formatValue(value) }}
              accessibilityState={{ disabled }}
              accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
              onAccessibilityAction={({ nativeEvent }) => {
                if (disabled) return;
                // One swipe moves by a step, but at least by a twentieth of the whole.
                const by = Math.max(step, (max - min) / 20);
                change(index, value + (nativeEvent.actionName === 'increment' ? by : -by));
              }}
              pointerEvents="none"
              style={{ position: 'absolute', left: toX(value) - (TOUCH - THUMB) / 2, width: TOUCH, height: TOUCH }}
              className="items-center justify-center"
            >
              <View className={cn('size-4 rounded-full border border-primary bg-background shadow-sm', dragged === index && 'ring-3 ring-focus-ring')} />
            </View>
          ))}
      </View>
    </GestureDetector>
  );
}
