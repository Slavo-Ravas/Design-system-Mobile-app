import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Platform, View } from 'react-native';
import { useUniwind } from 'uniwind';

import { BottomSheet, BottomSheetFooter } from '../bottom-sheet/bottom-sheet';
import { Button } from '../button/button';
import { useField } from '../field/field-context';
import { PickerTrigger, type PickerTriggerProps } from './picker-trigger';

export type TimePickerProps = Omit<PickerTriggerProps, 'iconPosition'> & {
  /** Hours and minutes, for example `09:30`. */
  value?: string;
  onValueChange: (value: string) => void;
  /** Title of the sheet on iOS. Inside a Field its label is used. */
  title?: string;
  is24Hour?: boolean;
  /** Minutes that can be chosen. The clock on Android moves to the nearest one by itself. */
  minuteInterval?: 1 | 5 | 10 | 15 | 30;
  /** Translate them. */
  doneLabel?: string;
  closeLabel?: string;
};

const toDate = (value = '12:00') => {
  const [hours = 0, minutes = 0] = value.split(':').map(Number);
  return new Date(2025, 0, 1, hours, minutes);
};
const toText = (date: Date) => [date.getHours(), date.getMinutes()].map((part) => String(part).padStart(2, '0')).join(':');

/** Opens the system's own time picker: wheels in a bottom sheet on iOS, a dialog on Android. */
export function TimePicker({
  value,
  onValueChange,
  title,
  placeholder = 'Pick a time',
  is24Hour = true,
  minuteInterval = 1,
  doneLabel = 'Done',
  closeLabel,
  accessibilityLabel,
  ...trigger
}: TimePickerProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(() => toDate(value));
  const { theme } = useUniwind();
  const field = useField({ accessibilityLabel: accessibilityLabel ?? title });
  const shown = value && (is24Hour ? value : new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' }).format(toDate(value)));

  const show = () => {
    if (Platform.OS !== 'android') {
      setDraft(toDate(value));
      setOpen(true);
      return;
    }
    DateTimePickerAndroid.open({
      mode: 'time',
      value: toDate(value),
      is24Hour,
      minuteInterval,
      onValueChange: (_event, date) => onValueChange(toText(date)),
    });
  };

  return (
    <>
      <PickerTrigger text={shown} open={open} onPress={show} placeholder={placeholder} accessibilityLabel={field.accessibilityLabel} {...trigger} />
      {Platform.OS !== 'android' && (
        <BottomSheet
          open={open}
          onOpenChange={setOpen}
          title={title ?? field.accessibilityLabel ?? placeholder}
          closeLabel={closeLabel}
          footer={
            <BottomSheetFooter>
              <Button
                buttonText={doneLabel}
                onPress={() => {
                  onValueChange(toText(draft));
                  setOpen(false);
                }}
              />
            </BottomSheetFooter>
          }
        >
          <View className="items-center">
            <DateTimePicker
              mode="time"
              display="spinner"
              value={draft}
              locale={is24Hour ? 'en_GB' : 'en_US'}
              minuteInterval={minuteInterval}
              themeVariant={theme === 'dark' ? 'dark' : 'light'}
              onValueChange={(_event, date) => setDraft(date)}
            />
          </View>
        </BottomSheet>
      )}
    </>
  );
}
