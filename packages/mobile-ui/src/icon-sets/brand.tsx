import { SetIcon, type SetIconProps } from './create-icon-set';
import { neutral, original } from './brand-data';

export type BrandIconName = keyof typeof original;
export type BrandIconProps = SetIconProps<BrandIconName> & {
  /** `neutral` has one color that follows the theme. */
  colors?: 'original' | 'neutral';
  /** Color of a neutral icon, for example `text-primary-foreground`. */
  className?: string;
};
export const brandIconNames = Object.keys(original) as BrandIconName[];

/** The logo of a service or a social network. */
export function BrandIcon({ name, colors = 'original', ...props }: BrandIconProps) {
  return <SetIcon xml={(colors === 'neutral' ? neutral : original)[name]} {...props} />;
}
