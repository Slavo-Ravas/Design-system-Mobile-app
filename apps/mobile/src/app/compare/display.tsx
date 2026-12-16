import { Alert, Badge, Button, Card, Divider, Text } from '@vacuumlabs/mobile-ui';
import { View } from 'react-native';

import { CompareScreen } from '../../lib/compare-screen';

const badges = ['default', 'secondary', 'outline', 'verified', 'success', 'pending', 'error', 'info'] as const;
const alerts = ['default', 'info', 'success', 'warning', 'error'] as const;

/** Badge, Alert, Divider and Card in the variants Figma draws. */
export default function CompareDisplay() {
  return (
    <CompareScreen>
      <View className="flex-row flex-wrap gap-2">
        {badges.map((variant) => (
          <Badge key={variant} variant={variant} label={variant === 'verified' ? 'Verified' : 'Badge'} />
        ))}
      </View>
      {alerts.map((variant) => (
        <Alert key={variant} variant={variant} title="Alert Title" description="This is an alert description." />
      ))}
      <Alert title="Alert Title" description="This is an alert description." buttonText="Button" />
      <Divider />
      <View className="h-6 flex-row gap-3">
        <Text className="text-sm">One</Text>
        <Divider orientation="vertical" />
        <Text className="text-sm">Two</Text>
      </View>
      <Card title="Title Text" description="This is a card description." footer={<Button size="medium" buttonText="Button" />}>
        <Text>Content</Text>
      </Card>
    </CompareScreen>
  );
}
