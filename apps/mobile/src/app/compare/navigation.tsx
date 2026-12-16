import { BottomNavigation, TopBar } from '@vacuumlabs/mobile-ui';
import { Download, Trash2, TrafficCone } from 'lucide-react-native';
import { useState } from 'react';
import { View } from 'react-native';

import { CompareScreen } from '../../lib/compare-screen';

const none = () => {};
const items = [1, 2, 3, 4, 5].map((n) => ({ value: `${n}`, label: 'Label', icon: TrafficCone, disabled: n === 5 }));

/** Top Bar and Bottom Navigation in the variants Figma draws. */
export default function CompareNavigation() {
  const [value, setValue] = useState('1');
  return (
    <View className="flex-1 bg-background">
      <TopBar title="Title" onBackPress={none} />
      <TopBar title="Title" supportedText="Supported text" onBackPress={none} />
      <TopBar title="Title" onBackPress={none} actionText="Action" onActionPress={none} scroll />
      <TopBar
        title="A very long title that does not fit"
        onBackPress={none}
        actionButtons={[
          { icon: Download, accessibilityLabel: 'Download', onPress: none },
          { icon: Trash2, accessibilityLabel: 'Delete', onPress: none },
        ]}
      />
      <CompareScreen>{null}</CompareScreen>
      <BottomNavigation items={items} value={value} onValueChange={setValue} />
    </View>
  );
}
