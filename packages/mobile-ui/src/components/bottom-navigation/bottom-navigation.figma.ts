// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=20880-8984
// source=packages/mobile-ui/src/components/bottom-navigation/bottom-navigation.tsx
// component=BottomNavigation
import figma from 'figma';



export default {
  id: 'bottom-navigation',
  example: figma.code`<BottomNavigation
  value={tab}
  onValueChange={setTab}
  items={[
    { value: 'home', label: 'Home', icon: House },
    { value: 'profile', label: 'Profile', icon: User },
  ]}
/>`,
  imports: ["import { BottomNavigation } from '@vacuumlabs/mobile-ui';", "import { House, User } from 'lucide-react-native';"],
  metadata: { nestable: true },
};
