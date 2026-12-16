import { BottomNavigation } from '@vacuumlabs/mobile-ui';
import { router, Tabs } from 'expo-router';
import { Component, House, ReceiptText, Settings } from 'lucide-react-native';

const items = [
  { value: 'index', href: '/', label: 'Overview', icon: House },
  { value: 'expenses', href: '/expenses', label: 'Expenses', icon: ReceiptText },
  { value: 'components', href: '/components', label: 'Library', icon: Component },
  { value: 'settings', href: '/settings', label: 'Settings', icon: Settings },
] as const;

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: 'transparent' } }}
      tabBar={({ state }) => (
        <BottomNavigation items={[...items]} value={state.routes[state.index]?.name ?? 'index'} onValueChange={(name) => router.navigate(items.find((item) => item.value === name)?.href ?? '/')} />
      )}
    >
      {items.map(({ value }) => (
        <Tabs.Screen key={value} name={value} />
      ))}
    </Tabs>
  );
}
