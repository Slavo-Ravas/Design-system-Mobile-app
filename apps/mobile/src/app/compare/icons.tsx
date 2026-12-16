import { Brightness, ChartBar, CirclePlusFilled, Dashboard, Icon, InnerShadowTop, ListDetails, Text } from '@vacuumlabs/mobile-ui';
import { BrandIcon, brandIconNames } from '@vacuumlabs/mobile-ui/brand-icons';
import { CryptoIcon, cryptoIconNames } from '@vacuumlabs/mobile-ui/crypto-icons';
import { Flag, flagNames } from '@vacuumlabs/mobile-ui/flags';
import { PaymentIcon, paymentIconNames } from '@vacuumlabs/mobile-ui/payment-icons';
import { StoreBadge, storeNames } from '@vacuumlabs/mobile-ui/store-badges';
import { useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { CompareScreen } from '../../lib/compare-screen';

/** All icon sets. `?set=crypto` opens the cryptocurrencies, which are many. */
export default function CompareIcons() {
  const { set } = useLocalSearchParams<{ set?: string }>();
  if (set === 'crypto') {
    return (
      <CompareScreen>
        <View className="flex-row flex-wrap gap-1">
          {cryptoIconNames.map((name) => (
            <CryptoIcon key={name} name={name} size={20} />
          ))}
        </View>
      </CompareScreen>
    );
  }
  return (
    <CompareScreen>
      <View className="flex-row gap-3">
        {[InnerShadowTop, Brightness, Dashboard, ListDetails, ChartBar, CirclePlusFilled].map((icon, index) => (
          <Icon key={index} as={icon} />
        ))}
      </View>
      <View className="flex-row flex-wrap gap-1.5">
        {paymentIconNames.map((name) => (
          <PaymentIcon key={name} name={name} />
        ))}
      </View>
      {(['original', 'neutral'] as const).map((colors) => (
        <View key={colors} className="flex-row flex-wrap gap-1.5">
          {brandIconNames.map((name) => (
            <BrandIcon key={name} name={name} colors={colors} />
          ))}
        </View>
      ))}
      <View className="flex-row flex-wrap gap-1">
        {flagNames.map((name) => (
          <Flag key={name} name={name} size={16} />
        ))}
      </View>
      <View className="flex-row flex-wrap gap-1">
        {storeNames.map((store) => (
          <StoreBadge key={store} store={store} onPress={() => {}} />
        ))}
        {storeNames.map((store) => (
          <StoreBadge key={store} store={store} variant="outline" onPress={() => {}} />
        ))}
      </View>
      <Text variant="muted">{`${flagNames.length} flags, ${brandIconNames.length} brands`}</Text>
    </CompareScreen>
  );
}
