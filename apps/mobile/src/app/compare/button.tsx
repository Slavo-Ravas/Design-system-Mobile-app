import { Button } from '@vacuumlabs/mobile-ui';
import { ArrowRight, Circle, Send } from 'lucide-react-native';
import { View } from 'react-native';

import { CompareScreen } from '../../lib/compare-screen';

const variants = ['default', 'secondary', 'destructive', 'outline', 'ghost', 'link'] as const;

/** Laid out like the Button page in Figma, so both can be compared side by side. */
export default function CompareButton() {
  return (
    <CompareScreen>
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
    </CompareScreen>
  );
}
