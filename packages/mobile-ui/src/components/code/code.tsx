import { Platform, ScrollView, View } from 'react-native';

import { cn } from '../../lib/cn';
import { Text } from '../text/text';

// The system's own typeface for code, so no extra font file is needed.
const monospace = { fontFamily: Platform.select({ ios: 'Menlo', default: 'monospace' }) };

/** A short value inside an interface: a code, a key, a command. */
export function InlineCode({ text, className }: { text: string; className?: string }) {
  return (
    <View className={cn('self-start rounded-sm bg-muted px-1.25 py-0.75', className)}>
      <Text selectable className="text-sm">
        {text}
      </Text>
    </View>
  );
}

/** Several lines of code. Long lines scroll sideways. */
export function Code({ text, className }: { text: string; className?: string }) {
  return (
    <ScrollView horizontal className={cn('grow-0 rounded-lg border border-border bg-muted', className)} contentContainerClassName="p-3.75">
      <Text selectable style={monospace} className="text-sm">
        {text}
      </Text>
    </ScrollView>
  );
}
