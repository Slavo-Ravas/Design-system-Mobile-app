import { Check } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { Icon } from '../components/icon/icon';
import { Text } from '../components/text/text';
import { cn } from './cn';

type Props = {
  label: string;
  checked: boolean;
  /** `checkbox` draws a box before the label, `radio` a mark after it. */
  role: 'radio' | 'checkbox';
  disabled?: boolean;
  /** Icon or avatar before the label. */
  media?: ReactNode;
  onPress: () => void;
};

/** One option in the sheet of Select and Combobox. */
export function OptionRow({ label, checked, role, disabled = false, media, onPress }: Props) {
  return (
    <Pressable
      role={role}
      disabled={disabled}
      accessibilityState={{ checked, disabled }}
      needsOffscreenAlphaCompositing
      onPress={onPress}
      className={cn(
        'min-h-control flex-row items-center gap-2 rounded-sm px-3 py-2 active:bg-accent',
        checked && role === 'radio' && 'bg-accent',
        disabled && 'opacity-50',
      )}
    >
      {role === 'checkbox' && (
        <View className={cn('size-4 items-center justify-center rounded border border-input bg-field', checked && 'border-primary bg-primary')}>
          {checked && <Icon as={Check} className="size-3.5 text-primary-foreground" />}
        </View>
      )}
      {media}
      <Text className="flex-1 text-sm">{label}</Text>
      {checked && role === 'radio' && <Icon as={Check} className="size-4" />}
    </Pressable>
  );
}

export function OptionGroupLabel({ children }: { children: string }) {
  return (
    <Text role="heading" className="px-3 py-1.5 font-sans-medium text-xs text-muted-foreground">
      {children}
    </Text>
  );
}
