import { useState } from 'react';
import { Image, type ImageSourcePropType, View } from 'react-native';

import { cn } from '../../lib/cn';
import { Text } from '../text/text';

const SIZES = { 5: 'size-5', 6: 'size-6', 8: 'size-8', 10: 'size-10', 12: 'size-12' } as const;

export type AvatarProps = {
  source?: ImageSourcePropType;
  /** One or two letters, shown without a picture or when it does not load. */
  fallbackText: string;
  /** Figma size step. 12 is 48 points, 5 is 20 points. */
  size?: keyof typeof SIZES;
  /** Name of the person. Leave out when the name is written next to the avatar. */
  accessibilityLabel?: string;
  className?: string;
};

export function Avatar({ source, fallbackText, size = 12, accessibilityLabel, className }: AvatarProps) {
  const [failed, setFailed] = useState<ImageSourcePropType>();
  const showImage = source !== undefined && failed !== source;
  return (
    <View
      accessible={Boolean(accessibilityLabel)}
      role={accessibilityLabel ? 'img' : undefined}
      accessibilityLabel={accessibilityLabel}
      accessibilityElementsHidden={!accessibilityLabel}
      importantForAccessibility={accessibilityLabel ? 'yes' : 'no-hide-descendants'}
      className={cn('items-center justify-center overflow-hidden rounded-full bg-muted', SIZES[size], className)}
    >
      {showImage ? (
        <Image source={source} onError={() => setFailed(source)} className="size-full" />
      ) : (
        // The initials are a picture: the circle does not grow, so neither does the text.
        <Text numberOfLines={1} maxFontSizeMultiplier={1} className={cn('w-full text-center', size === 5 ? '-mx-1 text-xs' : 'text-sm')}>
          {fallbackText}
        </Text>
      )}
    </View>
  );
}

export type AvatarGroupProps = {
  avatars: Omit<AvatarProps, 'size' | 'className'>[];
  size?: AvatarProps['size'];
  /** Read instead of the single avatars, for example "Anna, Peter and 3 others". */
  accessibilityLabel?: string;
  className?: string;
};

export function AvatarGroup({ avatars, size = 12, accessibilityLabel, className }: AvatarGroupProps) {
  return (
    <View accessible={Boolean(accessibilityLabel)} accessibilityLabel={accessibilityLabel} className={cn('flex-row self-start', className)}>
      {avatars.map((avatar, index) => (
        <Avatar key={index} {...avatar} size={size} className={cn('border-2 border-background', index > 0 && '-ml-2')} />
      ))}
    </View>
  );
}
