import { Minus } from 'lucide-react-native';
import { Fragment, useContext } from 'react';
import { TextInput, View } from 'react-native';

import { cn } from '../../lib/cn';
import { useFocus } from '../../lib/use-focus';
import { InSheetContext } from '../bottom-sheet/sheet-context';
import { useField } from '../field/field-context';
import { Icon } from '../icon/icon';
import { SheetTextInput } from '../input/text-field';
import { Text } from '../text/text';

export type InputOTPProps = {
  value: string;
  onValueChange: (value: string) => void;
  /** Called once the last digit is in. */
  onComplete?: (value: string) => void;
  length?: number;
  /** `digitsOnly` joins all slots, `simple` splits them by three, `withSeparator` by two, `withSpacing` separates each. */
  variant?: 'digitsOnly' | 'simple' | 'withSeparator' | 'withSpacing';
  disabled?: boolean;
  /** Red border. Inside a Field use its `errorText` instead. */
  error?: boolean;
  autoFocus?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  className?: string;
};

/** One-time code. Both systems offer the code from a text message above the keyboard. */
export function InputOTP({ value, onValueChange, onComplete, length = 6, variant = 'digitsOnly', autoFocus, className, ...props }: InputOTPProps) {
  const { error, disabled, ...a11y } = useField(props);
  const [focused, focusProps] = useFocus({});
  const Native = useContext(InSheetContext) ? SheetTextInput : TextInput;
  const groupSize = { digitsOnly: length, simple: 3, withSeparator: 2, withSpacing: 1 }[variant];
  const groups = Array.from({ length: Math.ceil(length / groupSize) }, (_, group) =>
    Array.from({ length: Math.min(groupSize, length - group * groupSize) }, (_unused, slot) => group * groupSize + slot),
  );
  const current = Math.min(value.length, length - 1);

  return (
    <View needsOffscreenAlphaCompositing className={cn(disabled && 'opacity-50', className)}>
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        className={cn('flex-row items-center', groups.length > 1 && 'gap-2')}
      >
        {groups.map((slots, group) => (
          <Fragment key={group}>
            {group > 0 && variant !== 'withSpacing' && <Icon as={Minus} className="size-6" />}
            <View className="shrink flex-row" style={{ flexGrow: slots.length, flexBasis: 0, maxWidth: slots.length * 48 }}>
              {slots.map((index, position) => (
                <View
                  key={index}
                  className={cn(
                    'min-h-control flex-1 items-center justify-center border border-input bg-field',
                    variant === 'digitsOnly' && 'shadow-xs',
                    // The padding stands in for the missing border, so all slots are equally wide.
                    position > 0 && 'border-l-0 pl-px',
                    position === 0 && 'rounded-l-md',
                    position === slots.length - 1 && 'rounded-r-md',
                    error && 'border-destructive',
                    focused && index === current && 'border border-primary pl-0',
                  )}
                >
                  <Text className="text-sm">{value[index]}</Text>
                </View>
              ))}
            </View>
          </Fragment>
        ))}
      </View>
      {/* One invisible input over all slots, so pasting and autofill work. */}
      <Native
        {...focusProps}
        {...a11y}
        value={value}
        onChangeText={(text) => {
          const next = text.replace(/\D/g, '').slice(0, length);
          if (next === value) return;
          onValueChange(next);
          if (next.length === length) onComplete?.(next);
        }}
        autoFocus={autoFocus}
        editable={!disabled}
        accessibilityState={{ disabled }}
        inputMode="numeric"
        textContentType="oneTimeCode"
        autoComplete="one-time-code"
        caretHidden
        // Android ignores the transparent text color, so the whole field is nearly invisible as well.
        // Below 0.01 iOS would ignore touches, and at 0 TalkBack would skip the field.
        style={{ opacity: 0.011 }}
        className="absolute inset-0 p-0 text-transparent"
      />
    </View>
  );
}
