import type { ReactElement } from 'react';
import { View } from 'react-native';

/** Storybook decorator: the app background and some space around the component. */
export const storyFrame = (Story: () => ReactElement) => (
  <View className="flex-1 gap-4 bg-background p-4">
    <Story />
  </View>
);
