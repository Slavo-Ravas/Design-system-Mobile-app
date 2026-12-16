import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';

import { BAR_TEXT_LIMIT } from '../../lib/bar-text';
import { cn } from '../../lib/cn';
import { Button } from '../button/button';
import { Select } from '../select/select';
import { Text } from '../text/text';
import { addDays, addMonths, dayKey, monthWeeks, weekNumber, type WeekStart } from './dates';

export type DateRange = { from?: Date; to?: Date };
type Single = { mode?: 'single'; value?: Date; onValueChange: (value: Date) => void };
type Range = { mode: 'range'; value?: DateRange; onValueChange: (value: DateRange) => void };

export type CalendarOptions = {
  /** Month shown first. By default the one with the value, or the current one. */
  defaultMonth?: Date;
  /** Months under each other. */
  numberOfMonths?: 1 | 2 | 3;
  min?: Date;
  max?: Date;
  /** Days that cannot be chosen, such as booked ones. They are crossed out. */
  isUnavailable?: (date: Date) => boolean;
  /** A short second line in a day, such as a price. */
  extraText?: (date: Date) => string | undefined;
  /** Choose the month and the year from a list. Good for distant dates such as a birthday. */
  monthAndYearSelector?: boolean;
  showWeekNumbers?: boolean;
  /** 0 is Sunday, 1 Monday, 6 Saturday. */
  weekStartsOn?: WeekStart;
  /** Language of month and day names, for example `sk`. */
  locale?: string;
  /** Read by screen readers. Translate them. */
  previousLabel?: string;
  nextLabel?: string;
  monthLabel?: string;
  yearLabel?: string;
};

export type CalendarProps = (Single | Range) & CalendarOptions & { className?: string };

export function Calendar({
  defaultMonth,
  numberOfMonths = 1,
  min,
  max,
  isUnavailable,
  extraText,
  monthAndYearSelector = false,
  showWeekNumbers = false,
  weekStartsOn = 0,
  locale = 'en',
  previousLabel = 'Previous month',
  nextLabel = 'Next month',
  monthLabel = 'Month',
  yearLabel = 'Year',
  className,
  ...props
}: CalendarProps) {
  const from = props.mode === 'range' ? props.value?.from : props.value;
  const to = props.mode === 'range' ? props.value?.to : props.value;
  const [month, setMonth] = useState(() => addMonths(defaultMonth ?? from ?? new Date(), 0));
  const names = useMemo(
    () => ({
      title: new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }),
      month: new Intl.DateTimeFormat(locale, { month: 'long' }),
      weekday: new Intl.DateTimeFormat(locale, { weekday: 'short' }),
      day: new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
    }),
    [locale],
  );

  const today = dayKey(new Date());
  const fromKey = from && dayKey(from);
  const toKey = to && dayKey(to);
  const first = addMonths(month, 0);
  const last = addMonths(month, numberOfMonths - 1);
  const canGoBack = !min || dayKey(addDays(first, -1)) >= dayKey(min);
  const canGoOn = !max || dayKey(addMonths(last, 1)) <= dayKey(max);

  const choose = (date: Date) => {
    if (props.mode !== 'range') return props.onValueChange(date);
    const start = props.value?.from;
    // The third tap starts again, and so does a tap before the start.
    if (!start || props.value?.to || dayKey(date) < dayKey(start)) return props.onValueChange({ from: date });
    return props.onValueChange({ from: start, to: date });
  };

  const header = (shown: Date, index: number) => {
    const title = names.title.format(shown);
    if (index > 0) {
      return (
        <Text role="heading" variant="small" className="py-1.5 text-center">
          {title}
        </Text>
      );
    }
    const thisYear = new Date().getFullYear();
    const firstYear = min?.getFullYear() ?? thisYear - 100;
    const lastYear = max?.getFullYear() ?? thisYear + 10;
    return (
      <View className="min-h-8 flex-row items-center justify-between gap-2">
        <Button
          version="icon"
          size="small"
          variant="ghost"
          leftIcon={ChevronLeft}
          accessibilityLabel={previousLabel}
          disabled={!canGoBack}
          onPress={() => setMonth(addMonths(month, -1))}
        />
        {monthAndYearSelector ? (
          <View className="flex-1 flex-row gap-1.5">
            <Select
              title={monthLabel}
              className="flex-1"
              value={String(shown.getMonth())}
              onValueChange={(value) => setMonth(new Date(shown.getFullYear(), Number(value), 1))}
              options={Array.from({ length: 12 }, (_, i) => ({ value: String(i), label: names.month.format(new Date(2024, i, 1)) }))}
            />
            <Select
              title={yearLabel}
              className="flex-1"
              value={String(shown.getFullYear())}
              onValueChange={(value) => setMonth(new Date(Number(value), shown.getMonth(), 1))}
              options={Array.from({ length: lastYear - firstYear + 1 }, (_, i) => ({ value: String(lastYear - i), label: String(lastYear - i) }))}
            />
          </View>
        ) : (
          <Text role="heading" variant="small" accessibilityLiveRegion="polite" className="shrink text-center">
            {title}
          </Text>
        )}
        <Button
          version="icon"
          size="small"
          variant="ghost"
          leftIcon={ChevronRight}
          accessibilityLabel={nextLabel}
          disabled={!canGoOn}
          onPress={() => setMonth(addMonths(month, 1))}
        />
      </View>
    );
  };

  return (
    <View className={cn('gap-4 rounded-lg border border-border bg-background p-2.75 shadow-sm', className)}>
      {Array.from({ length: numberOfMonths }, (_, index) => {
        const shown = addMonths(month, index);
        // One month always has six rows, so the arrows stay in place.
        const weeks = monthWeeks(shown, weekStartsOn, numberOfMonths === 1 ? 6 : undefined);
        return (
          <View key={index}>
            {header(shown, index)}
            <View className="mt-4 min-h-5.25 flex-row items-center" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
              {showWeekNumbers && <View className="w-8" />}
              {weeks[0]?.map((date) => (
                <Text key={date.getDay()} maxFontSizeMultiplier={BAR_TEXT_LIMIT} className="flex-1 text-center text-xs text-muted-foreground">
                  {names.weekday.format(date).slice(0, 2)}
                </Text>
              ))}
            </View>
            {/* Days are circles of 32 in a touch area of 40, so the rows are as far apart as in Figma. */}
            <View className={cn('mt-1', extraText && 'gap-1')}>
              {weeks.map((week) => (
                <View key={dayKey(week[0] as Date)} className="flex-row items-center">
                  {showWeekNumbers && (
                    <Text aria-hidden maxFontSizeMultiplier={BAR_TEXT_LIMIT} className="w-8 text-center text-sm text-muted-foreground opacity-50">
                      {weekNumber(week[0] as Date)}
                    </Text>
                  )}
                  {week.map((date, column) => {
                    const key = dayKey(date);
                    const isRange = props.mode === 'range' && fromKey !== undefined && toKey !== undefined && fromKey < toKey;
                    return (
                      <Day
                        key={key}
                        date={date}
                        label={names.day.format(date)}
                        extra={extraText?.(date)}
                        tall={Boolean(extraText)}
                        outside={date.getMonth() !== shown.getMonth()}
                        today={key === today}
                        selected={key === fromKey || key === toKey}
                        band={
                          isRange && key >= fromKey && key <= toKey
                            ? { start: key === fromKey, end: key === toKey, rowStart: column === 0, rowEnd: column === 6 }
                            : undefined
                        }
                        disabled={(min && key < dayKey(min)) || (max && key > dayKey(max)) || false}
                        unavailable={isUnavailable?.(date) ?? false}
                        onPress={() => choose(date)}
                      />
                    );
                  })}
                </View>
              ))}
            </View>
          </View>
        );
      })}
    </View>
  );
}

type DayProps = {
  date: Date;
  label: string;
  extra?: string;
  tall: boolean;
  outside: boolean;
  today: boolean;
  selected: boolean;
  band?: { start: boolean; end: boolean; rowStart: boolean; rowEnd: boolean };
  disabled: boolean;
  unavailable: boolean;
  onPress: () => void;
};

function Day({ date, label, extra, tall, outside, today, selected, band, disabled, unavailable, onPress }: DayProps) {
  // Days of the months around only complete the grid.
  const chosen = selected && !outside;
  const quiet = outside || disabled || unavailable;
  return (
    <Pressable
      role="button"
      accessible={!outside}
      accessibilityElementsHidden={outside}
      importantForAccessibility={outside ? 'no-hide-descendants' : 'yes'}
      accessibilityLabel={extra ? `${label}, ${extra}` : label}
      accessibilityState={{ selected: chosen, disabled: disabled || unavailable }}
      disabled={quiet}
      onPress={onPress}
      className={cn('flex-1 items-center justify-center active:opacity-60', tall ? 'h-12' : 'h-10')}
    >
      {band && (
        <View
          className={cn(
            'absolute bg-accent',
            tall ? 'inset-y-0' : 'inset-y-1',
            band.start ? 'left-1/2' : 'left-0',
            // One point over the edge, or Android leaves hairlines between the days.
            band.end ? 'right-1/2' : band.rowEnd ? 'right-0' : '-right-px',
            band.rowStart && 'rounded-l-full',
            band.rowEnd && 'rounded-r-full',
          )}
        />
      )}
      <View
        // A new view when the day is chosen: Android forgets the rounding when a background appears later.
        key={chosen ? 'chosen' : 'plain'}
        className={cn(
          'items-center justify-center',
          tall ? 'h-12 w-full rounded-md' : 'size-8 rounded-full',
          today && !outside && 'bg-accent',
          chosen && 'bg-primary',
          disabled && !outside && 'opacity-50',
        )}
      >
        <Text
          maxFontSizeMultiplier={BAR_TEXT_LIMIT}
          className={cn('text-sm', quiet && 'text-muted-foreground', unavailable && !outside && 'line-through', chosen && 'text-primary-foreground')}
        >
          {date.getDate()}
        </Text>
        {extra && !outside && (
          <Text
            numberOfLines={1}
            maxFontSizeMultiplier={BAR_TEXT_LIMIT}
            className={cn('text-xs opacity-70', quiet && 'text-muted-foreground', chosen && 'text-primary-foreground')}
          >
            {extra}
          </Text>
        )}
      </View>
    </Pressable>
  );
}
