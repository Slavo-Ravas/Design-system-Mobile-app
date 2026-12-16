import { type ReactNode, useEffect, useMemo } from 'react';
import { AccessibilityInfo, Platform, Pressable, View } from 'react-native';

import { cn } from '../../lib/cn';
import { Text } from '../text/text';
import { FieldContext } from './field-context';

export type FieldProps = {
  label?: string;
  /** Help under the control. Hidden while there is an error. */
  description?: string;
  /** What is wrong and how to fix it. Turns the field red. */
  errorText?: string;
  disabled?: boolean;
  /** A link on the right of the label, such as "Forgot your password?". */
  linkText?: string;
  onLinkPress?: () => void;
  /** One Input, Textarea or Select. */
  children: ReactNode;
  className?: string;
};

export function Field({
  label,
  description,
  errorText,
  disabled = false,
  linkText,
  onLinkPress,
  children,
  className,
}: FieldProps) {
  const error = Boolean(errorText);
  const helper = errorText || description;
  const state = useMemo(() => ({ label, hint: helper, error, disabled }), [label, helper, error, disabled]);

  // Android reads the error by itself through the live region below.
  useEffect(() => {
    if (errorText && Platform.OS === 'ios') AccessibilityInfo.announceForAccessibility(errorText);
  }, [errorText]);

  return (
    <View className={cn('gap-1', className)}>
      {(label || linkText) && (
        <View className="flex-row flex-wrap items-start justify-between gap-x-2">
          {/* The control already carries this name, so screen readers do not read it twice. */}
          <Text
            accessibilityElementsHidden
            importantForAccessibility="no"
            variant="small"
            className={error ? 'text-destructive' : undefined}
          >
            {label}
          </Text>
          {linkText && (
            <Pressable role="link" hitSlop={{ top: 24, bottom: 4, left: 14, right: 14 }} onPress={onLinkPress} className="active:opacity-60">
              <Text className="text-sm">{linkText}</Text>
            </Pressable>
          )}
        </View>
      )}
      <FieldContext.Provider value={state}>{children}</FieldContext.Provider>
      {helper && (
        <Text
          accessibilityLiveRegion={error ? 'polite' : 'none'}
          className={cn('text-sm', error ? 'text-destructive' : 'text-muted-foreground')}
        >
          {helper}
        </Text>
      )}
    </View>
  );
}
