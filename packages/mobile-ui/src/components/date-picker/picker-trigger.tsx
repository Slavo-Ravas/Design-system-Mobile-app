import type { LucideIcon } from 'lucide-react-native';
import { Keyboard, Pressable } from 'react-native';

import { cn } from '../../lib/cn';
import { useFocus } from '../../lib/use-focus';
import { useField } from '../field/field-context';
import { Icon } from '../icon/icon';
import { fieldBox } from '../input/text-field';
import { Text } from '../text/text';

export type PickerTriggerProps = {
  placeholder?: string;
  iconPosition?: 'left' | 'right';
  disabled?: boolean;
  /** Red border. Inside a Field use its `errorText` instead. */
  error?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  className?: string;
};

/** The box that opens DatePicker and TimePicker. Not exported from the library. */
export function PickerTrigger({
  icon,
  text,
  placeholder,
  iconPosition = 'left',
  open,
  onPress,
  className,
  ...props
}: PickerTriggerProps & { icon?: LucideIcon; text?: string; open: boolean; onPress: () => void }) {
  const { error, disabled, ...a11y } = useField(props);
  const [focused, focusProps] = useFocus({});
  const picture = icon && <Icon as={icon} className={iconPosition === 'left' ? 'size-4' : 'size-3.5'} />;
  return (
    <Pressable
      {...focusProps}
      {...a11y}
      role="button"
      accessibilityValue={{ text: text ?? placeholder }}
      accessibilityState={{ disabled, expanded: open }}
      disabled={disabled}
      needsOffscreenAlphaCompositing
      onPress={() => {
        Keyboard.dismiss();
        onPress();
      }}
      className={cn(fieldBox({ active: open || focused, error, disabled }), 'min-h-control items-center py-1.75', className)}
    >
      {iconPosition === 'left' && picture}
      <Text className={cn('flex-1', icon ? 'text-sm' : 'text-base', icon && iconPosition === 'left' && 'font-sans-medium')}>{text ?? placeholder}</Text>
      {iconPosition === 'right' && picture}
    </Pressable>
  );
}
