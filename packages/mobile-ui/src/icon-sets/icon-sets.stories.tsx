import type { Meta, StoryObj } from '@storybook/react-native';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { storyFrame } from '../lib/story-frame';
import { BrandIcon, brandIconNames } from './brand';
import { CryptoIcon, cryptoIconNames } from './crypto';
import { Flag, flagNames } from './flag';
import { PaymentIcon, paymentIconNames } from './payment';
import { StoreBadge, storeNames } from './store';

export default { title: 'Components/Icon sets', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

const Grid = ({ children }: { children: ReactNode }) => <View className="flex-row flex-wrap gap-2">{children}</View>;
const open = () => {};

export const Flags: Story = {
  render: () => (
    <Grid>
      {flagNames.map((name) => (
        <Flag key={name} name={name} />
      ))}
    </Grid>
  ),
};
export const Payments: Story = {
  render: () => (
    <Grid>
      {paymentIconNames.map((name) => (
        <PaymentIcon key={name} name={name} />
      ))}
    </Grid>
  ),
};
export const Crypto: Story = {
  render: () => (
    <Grid>
      {cryptoIconNames.map((name) => (
        <CryptoIcon key={name} name={name} />
      ))}
    </Grid>
  ),
};
export const Brands: Story = {
  render: () => (
    <Grid>
      {brandIconNames.map((name) => (
        <BrandIcon key={name} name={name} />
      ))}
    </Grid>
  ),
};
export const BrandsInOneColor: Story = {
  render: () => (
    <Grid>
      {brandIconNames.map((name) => (
        <BrandIcon key={name} name={name} colors="neutral" />
      ))}
    </Grid>
  ),
};
export const Stores: Story = {
  render: () => (
    <Grid>
      {storeNames.map((store) => (
        <StoreBadge key={store} store={store} onPress={open} />
      ))}
      {storeNames.map((store) => (
        <StoreBadge key={store} store={store} variant="outline" onPress={open} />
      ))}
    </Grid>
  ),
};
