// TEMPORARY: proves that classes written in the library reach the app. Removed once Button exists.
import { Pressable, Text } from 'react-native';

type SpikeBoxProps = { label: string; onPress?: () => void };

export function SpikeBox({ label, onPress }: SpikeBoxProps) {
  return (
    <Pressable
      role="button"
      onPress={onPress}
      className="min-h-12 items-center justify-center rounded-md bg-sky-900 px-4 active:opacity-60 dark:bg-sky-200"
    >
      <Text className="font-[Geist_600SemiBold] text-base text-white dark:text-neutral-900">{label}</Text>
    </Pressable>
  );
}
