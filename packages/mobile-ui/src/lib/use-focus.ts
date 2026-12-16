import { useState } from 'react';
import type { BlurEvent, FocusEvent } from 'react-native';

type FocusProps = {
  onFocus?: ((event: FocusEvent) => void) | null;
  onBlur?: ((event: BlurEvent) => void) | null;
};

/**
 * Tracks focus, because the `focus:` class works only in a browser.
 * Spread the returned handlers after the owner's props; they call the owner's handlers too.
 */
export function useFocus({ onFocus, onBlur }: FocusProps) {
  const [focused, setFocused] = useState(false);
  return [
    focused,
    {
      onFocus: (event: FocusEvent) => {
        setFocused(true);
        onFocus?.(event);
      },
      onBlur: (event: BlurEvent) => {
        setFocused(false);
        onBlur?.(event);
      },
    },
  ] as const;
}
