import { Pressable } from 'react-native';

import { SetIcon } from './create-icon-set';
import { black, outline } from './store-data';

export type StoreName = keyof typeof black;
export type StoreBadgeProps = {
  store: StoreName;
  variant?: 'black' | 'outline';
  onPress: () => void;
  /** The badge is a picture, so screen readers need its text. Translate it. */
  accessibilityLabel?: string;
};
export const storeNames = Object.keys(black) as StoreName[];

/** "Get it on…" badge. Opens the app's page in a store. */
export function StoreBadge({ store, variant = 'black', onPress, accessibilityLabel = `Get it on ${store}` }: StoreBadgeProps) {
  const xml = (variant === 'outline' ? outline : black)[store];
  return (
    <Pressable role="link" accessibilityLabel={accessibilityLabel} hitSlop={4} onPress={onPress} needsOffscreenAlphaCompositing className="self-start active:opacity-60">
      {/* Chromebook is drawn with more space around it. */}
      <SetIcon xml={xml} size={store === 'Chromebook' ? 50 : 40} />
    </Pressable>
  );
}
