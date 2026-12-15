import { Button } from '@vacuumlabs/mobile-ui';
import { useLocalSearchParams } from 'expo-router';
import { ArrowRight, Circle, Send } from 'lucide-react-native';
import { useEffect } from 'react';
import { ScrollView, View } from 'react-native';
import { Uniwind } from 'uniwind';

const variants = ['default', 'secondary', 'destructive', 'outline', 'ghost', 'link'] as const;

/** Laid out like the Button page in Figma, so both can be compared side by side. `?theme=dark` switches the theme. */
export default function CompareButton() {
  const { theme } = useLocalSearchParams<{ theme?: string }>();
  useEffect(() => {
    if (theme === 'dark' || theme === 'light') Uniwind.setTheme(theme);
  }, [theme]);
  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="gap-3 px-4 py-16">
      {variants.map((variant) => (
        <View key={variant} className="gap-2">
          <Button variant={variant} buttonText="Button" />
          <View className="flex-row flex-wrap items-center gap-2">
            <Button size="medium" variant={variant} buttonText="Button" />
            <Button size="small" variant={variant} buttonText="Button" />
            <Button size="small" variant={variant} buttonText="Button" disabled />
            <Button size="small" variant={variant} buttonText="Button" loading />
          </View>
        </View>
      ))}
      <View className="flex-row items-center gap-2">
        <Button version="icon" leftIcon={Circle} accessibilityLabel="Large" />
        <Button version="icon" size="medium" variant="secondary" leftIcon={Circle} accessibilityLabel="Medium" />
        <Button version="icon" size="small" variant="outline" leftIcon={Circle} accessibilityLabel="Small" />
        <Button version="icon" variant="destructive" leftIcon={Circle} accessibilityLabel="Loading" loading />
      </View>
      <View className="flex-row flex-wrap gap-2">
        <Button size="medium" variant="outline" buttonText="Send" leftIcon={Send} />
        <Button size="medium" variant="outline" buttonText="Wait" rightIcon={ArrowRight} loading />
      </View>
    </ScrollView>
  );
}
