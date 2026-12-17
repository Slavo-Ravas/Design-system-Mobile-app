import { useQueryClient } from '@tanstack/react-query';
import { Avatar, Button, Item, Switch, SwitchGroup, Text } from '@vacuumlabs/mobile-ui';
import Constants from 'expo-constants';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { useDemo, useSettings } from '../../features/settings/store';
import { Screen } from '../../lib/screen';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View className="gap-3">
      <Text variant="large" role="heading">
        {title}
      </Text>
      <SwitchGroup accessibilityLabel={title}>{children}</SwitchGroup>
    </View>
  );
}

export default function Settings() {
  const { email, dark, notifications, setDark, setNotifications, signOut } = useSettings();
  const { failing, setFailing } = useDemo();
  const client = useQueryClient();
  return (
    <Screen title="Settings">
      <Item variant="outline" title={email ?? ''} description="Sample account" media={<Avatar size={10} fallbackText={(email ?? '?').slice(0, 2).toUpperCase()} />} />
      <Section title="Preferences">
        <Switch checked={dark} onCheckedChange={setDark} label="Dark mode" description="Light is the default, whatever the phone is set to." controlPosition="right" />
        <Switch checked={notifications} onCheckedChange={setNotifications} label="Notifications" description="When an expense is approved or rejected. Sample only." controlPosition="right" />
      </Section>
      <Section title="For testing">
        <Switch
          checked={failing}
          onCheckedChange={(value) => {
            setFailing(value);
            client.resetQueries();
          }}
          label="No connection"
          description="Every request fails, so you can see the error states."
          controlPosition="right"
        />
      </Section>
      <Button
        variant="outline"
        buttonText="Sign out"
        onPress={() => {
          client.clear();
          signOut();
        }}
      />
      <Text className="text-center text-sm text-muted-foreground">
        {Constants.expoConfig?.name} {Constants.expoConfig?.version}
      </Text>
    </Screen>
  );
}
