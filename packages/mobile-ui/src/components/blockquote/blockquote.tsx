import { View } from 'react-native';

import { cn } from '../../lib/cn';
import { Text } from '../text/text';

/** Someone else's words, set apart from the text. */
export function Blockquote({ text, className }: { text: string; className?: string }) {
  return (
    <View className={cn('border-l-2 border-border pl-6', className)}>
      <Text>{text}</Text>
    </View>
  );
}
