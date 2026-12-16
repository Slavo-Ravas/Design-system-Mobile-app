import { type ReactNode, useEffect, useMemo } from 'react';
import { AccessibilityInfo, Platform, View } from 'react-native';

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
  /** A small link under the field, such as "Forgot your password?". */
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
      {label && (
        // The control already carries this name, so screen readers do not read it twice.
        <Text
          accessibilityElementsHidden
          importantForAccessibility="no"
          variant="small"
          className={error ? 'text-destructive' : undefined}
        >
          {label}
        </Text>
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
      {linkText && (
        <Text role="link" onPress={onLinkPress} className="self-start py-1 text-sm text-foreground underline">
          {linkText}
        </Text>
      )}
    </View>
  );
}
