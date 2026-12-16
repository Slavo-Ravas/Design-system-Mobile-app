import { Calendar as CalendarIcon } from 'lucide-react-native';
import { useState } from 'react';

import { BottomSheet, BottomSheetFooter } from '../bottom-sheet/bottom-sheet';
import { Button } from '../button/button';
import { Calendar, type CalendarOptions, type DateRange } from '../calendar/calendar';
import { useField } from '../field/field-context';
import { PickerTrigger, type PickerTriggerProps } from './picker-trigger';

type Single = { mode?: 'single'; value?: Date; onValueChange: (value: Date) => void };
type Range = { mode: 'range'; value?: DateRange; onValueChange: (value: DateRange) => void };

export type DatePickerProps = (Single | Range) &
  CalendarOptions &
  PickerTriggerProps & {
    /** Title of the sheet. Inside a Field its label is used. */
    title?: string;
    /** Button that closes the sheet after choosing a range. Translate it. */
    doneLabel?: string;
    closeLabel?: string;
    /** Changes how the date is written. By default a short form in `locale`. */
    formatDate?: (date: Date) => string;
  };

/** Opens a Calendar in a bottom sheet. */
export function DatePicker({
  title,
  placeholder = 'Pick a date',
  iconPosition,
  disabled,
  error,
  accessibilityLabel,
  accessibilityHint,
  className,
  doneLabel = 'Done',
  closeLabel,
  formatDate,
  ...calendar
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const field = useField({ accessibilityLabel: accessibilityLabel ?? title });
  const format = formatDate ?? ((date: Date) => new Intl.DateTimeFormat(calendar.locale ?? 'en', { day: 'numeric', month: 'short', year: 'numeric' }).format(date));
  const range = calendar.mode === 'range' ? calendar.value : undefined;
  const text =
    calendar.mode === 'range'
      ? range?.from && [range.from, range.to].map((date) => (date ? format(date) : '…')).join(' – ')
      : calendar.value && format(calendar.value);

  const look = 'border-0 bg-transparent p-0 shadow-none';
  return (
    <>
      <PickerTrigger
        icon={CalendarIcon}
        text={text}
        open={open}
        onPress={() => setOpen(true)}
        {...{ placeholder, iconPosition, disabled, error, accessibilityHint, className }}
        accessibilityLabel={field.accessibilityLabel}
      />
      <BottomSheet
        open={open}
        onOpenChange={setOpen}
        title={title ?? field.accessibilityLabel ?? placeholder}
        closeLabel={closeLabel}
        footer={
          calendar.mode === 'range' ? (
            <BottomSheetFooter>
              <Button buttonText={doneLabel} disabled={!range?.to} onPress={() => setOpen(false)} />
            </BottomSheetFooter>
          ) : undefined
        }
      >
        {calendar.mode === 'range' ? (
          <Calendar {...calendar} className={look} />
        ) : (
          <Calendar
            {...calendar}
            className={look}
            onValueChange={(date) => {
              calendar.onValueChange(date);
              setOpen(false);
            }}
          />
        )}
      </BottomSheet>
    </>
  );
}
