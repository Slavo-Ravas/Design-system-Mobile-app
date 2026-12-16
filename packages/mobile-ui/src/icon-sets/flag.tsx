import { SetIcon, type SetIconProps } from './create-icon-set';
import { icons } from './flag-data';

export type FlagName = keyof typeof icons;
export type FlagProps = SetIconProps<FlagName>;
export const flagNames = Object.keys(icons) as FlagName[];

/** A round flag of a country, region or organization. */
export function Flag({ name, ...props }: FlagProps) {
  return <SetIcon xml={icons[name]} {...props} />;
}
