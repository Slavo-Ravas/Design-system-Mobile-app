import { ScrollView, View } from 'react-native';

import { cn } from '../../lib/cn';
import { Text } from '../text/text';

/** A short value inside an interface: a code, a key, a command. */
export function InlineCode({ text, className }: { text: string; className?: string }) {
  return (
    <View className={cn('self-start rounded-sm bg-muted px-1.25 py-0.75', className)}>
      <Text selectable className="font-mono text-sm">
        {text}
      </Text>
    </View>
  );
}

/** Several lines of code. Long lines scroll sideways. */
export function Code({ text, className }: { text: string; className?: string }) {
  return (
    <ScrollView horizontal className={cn('grow-0 rounded-lg border border-border bg-code', className)} contentContainerClassName="p-3.75">
      <Text selectable className="font-mono text-base text-code-foreground">
        {text}
      </Text>
    </ScrollView>
  );
}
