import { Stack } from 'expo-router';
import { View } from 'react-native';

import { states, variantScreens } from '../../features/book-a-room/states';
import { PrototypeTools } from '../../lib/prototype-tools';

export default function PrototypeLayout() {
  return (
    <View className="flex-1">
      <Stack screenOptions={{ headerShown: false }} />
      <PrototypeTools name="book-a-room" states={states} variantScreens={variantScreens} />
    </View>
  );
}
