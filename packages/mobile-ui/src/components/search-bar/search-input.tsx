import { CircleX, Search } from 'lucide-react-native';
import { Pressable } from 'react-native';

import { Icon } from '../icon/icon';
import { TextField, type TextFieldProps } from '../input/text-field';
import { Spinner } from '../spinner/spinner';

export type SearchInputProps = Omit<TextFieldProps, 'value' | 'onChangeText' | 'error'> & {
  value: string;
  onChangeText: (text: string) => void;
  /** Results are on their way. */
  loading?: boolean;
  /** Read by screen readers on the button that empties the input. Translate it. */
  clearLabel?: string;
};

export function SearchInput({ value, onChangeText, loading = false, clearLabel = 'Clear', ...props }: SearchInputProps) {
  return (
    <TextField
      accessibilityRole="search"
      accessibilityLabel={props.placeholder}
      returnKeyType="search"
      autoCorrect={false}
      inputClassName="py-0"
      {...props}
      value={value}
      onChangeText={onChangeText}
      left={loading ? <Spinner size={4} className="text-muted-foreground" /> : <Icon as={Search} className="size-4" />}
      right={
        value !== '' &&
        !props.disabled && (
          <Pressable role="button" accessibilityLabel={clearLabel} hitSlop={16} onPress={() => onChangeText('')} className="active:opacity-60">
            <Icon as={CircleX} className="size-4" />
          </Pressable>
        )
      }
    />
  );
}
