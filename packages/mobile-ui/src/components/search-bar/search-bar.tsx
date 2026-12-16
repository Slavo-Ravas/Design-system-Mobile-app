import { ArrowLeft } from 'lucide-react-native';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BAR_TEXT_LIMIT } from '../../lib/bar-text';
import { cn } from '../../lib/cn';
import { Button } from '../button/button';
import { SearchInput, type SearchInputProps } from './search-input';

export type SearchBarProps = Omit<SearchInputProps, 'className'> & {
  /** Shows the back arrow before the input. */
  onBackPress?: () => void;
  /** Read by screen readers on the back arrow. Translate it. */
  backLabel?: string;
  /** Text action after the input, such as "Cancel". */
  actionText?: string;
  onActionPress?: () => void;
  className?: string;
};

export function SearchBar({ onBackPress, backLabel = 'Back', actionText, onActionPress, className, ...input }: SearchBarProps) {
  return (
    <View className={cn('min-h-13 flex-row items-center gap-2 px-4 py-0.5', className)}>
      {onBackPress && (
        <Button version="icon" size="medium" variant="secondary" leftIcon={ArrowLeft} accessibilityLabel={backLabel} onPress={onBackPress} />
      )}
      <SearchInput {...input} className="flex-1" />
      {actionText && (
        <Button size="medium" variant="link" buttonText={actionText} maxFontSizeMultiplier={BAR_TEXT_LIMIT} onPress={onActionPress} className="-mr-2 px-2" />
      )}
    </View>
  );
}

export type SearchTopBarProps = SearchBarProps & {
  /** Set to true once the content under the bar has scrolled. Adds a background and a line. */
  scroll?: boolean;
};

/** SearchBar in place of a TopBar. Leaves room for the status bar. */
export function SearchTopBar({ scroll = false, className, ...props }: SearchTopBarProps) {
  const { top } = useSafeAreaInsets();
  return (
    <View style={{ paddingTop: top }} className={cn('border-b border-transparent', scroll && 'border-border bg-background', className)}>
      <SearchBar {...props} className="-mb-px" />
    </View>
  );
}
