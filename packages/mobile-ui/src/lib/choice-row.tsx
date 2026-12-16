import type { ReactNode } from 'react';
import { Pressable, type PressableProps, View } from 'react-native';

import { Text } from '../components/text/text';
import { cn } from './cn';
import { useFocus } from './use-focus';

type Named = { label: string; accessibilityLabel?: string } | { label?: undefined; accessibilityLabel: string };

export type ChoiceProps = Named &
  Pick<PressableProps, 'testID' | 'onFocus' | 'onBlur' | 'accessibilityHint'> & {
    description?: string;
    /** Puts the whole row in a bordered box that is highlighted when on. */
    box?: boolean;
    /** Side of the control. */
    controlPosition?: 'left' | 'right';
    disabled?: boolean;
    className?: string;
  };

type Props = ChoiceProps & {
  role: 'checkbox' | 'radio' | 'switch';
  checked: boolean;
  onPress: () => void;
  control: ReactNode;
  /** Shape of the control, so the focus ring follows it. */
  controlClassName: string;
  rowClassName: string;
  boxClassName: string;
  textClassName: string;
};

/** The control, its label and description as one touch target. Shared by Checkbox, RadioButton and Switch. */
export function ChoiceRow({
  label,
  description,
  box = false,
  controlPosition = 'left',
  disabled = false,
  className,
  role,
  checked,
  onPress,
  control,
  controlClassName,
  rowClassName,
  boxClassName,
  textClassName,
  ...props
}: Props) {
  const [focused, focusProps] = useFocus(props);
  return (
    <Pressable
      {...props}
      {...focusProps}
      role={role}
      accessibilityLabel={props.accessibilityLabel ?? label}
      accessibilityHint={props.accessibilityHint ?? description}
      accessibilityState={{ checked, disabled }}
      disabled={disabled}
      onPress={onPress}
      // The row itself is 16 to 44 points high.
      hitSlop={box ? 0 : description ? 4 : label ? 14 : 16}
      className={cn(
        'flex-row items-start',
        !label && !box && 'self-start',
        rowClassName,
        box && cn('border border-border p-3.75', boxClassName),
        box && checked && 'border-primary bg-selected',
        className,
      )}
    >
      {({ pressed }) => {
        const styledControl = (
          <View
            needsOffscreenAlphaCompositing
            className={cn(controlClassName, pressed && 'opacity-60', disabled && 'opacity-50', focused && 'ring-3 ring-focus-ring')}
          >
            {control}
          </View>
        );
        return (
          <>
            {controlPosition === 'left' && styledControl}
            {label && (
              <View className={cn('flex-1', textClassName)}>
                <Text variant="small" className={disabled ? 'opacity-70' : undefined}>
                  {label}
                </Text>
                {description && <Text className="text-sm text-muted-foreground">{description}</Text>}
              </View>
            )}
            {controlPosition === 'right' && styledControl}
          </>
        );
      }}
    </Pressable>
  );
}
