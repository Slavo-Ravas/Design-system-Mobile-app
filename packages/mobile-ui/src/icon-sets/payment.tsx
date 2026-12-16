import { SetIcon, type SetIconProps } from './create-icon-set';
import { icons } from './payment-data';

export type PaymentIconName = keyof typeof icons;
export type PaymentIconProps = SetIconProps<PaymentIconName>;
export const paymentIconNames = Object.keys(icons) as PaymentIconName[];

/** The card of a payment method or a payment service. */
export function PaymentIcon({ name, ...props }: PaymentIconProps) {
  return <SetIcon xml={icons[name]} {...props} />;
}
