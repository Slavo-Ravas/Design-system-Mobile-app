import { View } from 'react-native';

import { cn } from '../../lib/cn';
import { Text } from '../text/text';

export type ListProps = { items: string[]; /** Numbers instead of dots. */ ordered?: boolean; className?: string };

/** Short points inside a text. For rows that can be pressed use ItemGroup. */
export function List({ items, ordered = false, className }: ListProps) {
  return (
    <View role="list" className={cn('gap-2 pl-6', className)}>
      {items.map((item, index) => (
        <View key={index} accessible role="listitem" accessibilityLabel={ordered ? `${index + 1}. ${item}` : item} className="flex-row">
          <Text className="min-w-6 text-center">{ordered ? `${index + 1}.` : '•'}</Text>
          <Text className="flex-1">{item}</Text>
        </View>
      ))}
    </View>
  );
}
