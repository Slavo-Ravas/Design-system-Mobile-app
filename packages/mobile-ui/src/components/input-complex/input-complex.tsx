import type { ReactNode } from 'react';

import { TextField, type TextFieldProps } from '../input/text-field';

export type InputComplexProps = TextFieldProps & {
  /** Stays inside the box and moves up when the input is active or filled. */
  label: string;
  /** Short text before the value, such as "+421". */
  prefix?: string;
  /** Short text after the value, such as "€". */
  suffix?: string;
  leftAddon?: ReactNode;
  rightAddon?: ReactNode;
};

/** A taller Input with the label inside. Put it in a Field without a label to show help and errors. */
export function InputComplex({ label, leftAddon, rightAddon, ...props }: InputComplexProps) {
  return <TextField innerLabel={label} left={leftAddon} right={rightAddon} inputClassName="py-0" className="min-h-14" {...props} />;
}
