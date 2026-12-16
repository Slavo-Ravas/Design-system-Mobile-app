import { SetIcon, type SetIconProps } from './create-icon-set';
import { icons } from './crypto-data';

export type CryptoIconName = keyof typeof icons;
export type CryptoIconProps = SetIconProps<CryptoIconName>;
export const cryptoIconNames = Object.keys(icons) as CryptoIconName[];

/** The logo of a cryptocurrency, by its symbol. */
export function CryptoIcon({ name, ...props }: CryptoIconProps) {
  return <SetIcon xml={icons[name]} {...props} />;
}
