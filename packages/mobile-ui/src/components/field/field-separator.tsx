import { View } from 'react-native';

import { cn } from '../../lib/cn';
import { Divider } from '../divider/divider';
import { Text } from '../text/text';

export type FieldSeparatorProps = { text?: string; className?: string };

/** A line between two parts of a form, with a short word such as "or". */
export function FieldSeparator({ text, className }: FieldSeparatorProps) {
  return (
    <View className={cn('min-h-5 flex-row items-center', className)}>
      <Divider className="flex-1 self-center" />
      {text && <Text className="shrink px-2 text-center text-sm text-muted-foreground">{text}</Text>}
      {text && <Divider className="flex-1 self-center" />}
    </View>
  );
}
