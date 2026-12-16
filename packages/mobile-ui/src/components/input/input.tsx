import type { ReactNode } from 'react';

import { TextField, type TextFieldProps } from './text-field';

export type InputProps = TextFieldProps & {
  /** An Icon or a short Text before the value, such as a search icon or "€". */
  leftAddon?: ReactNode;
  /** An Icon, a short Text or a small icon Button after the value. */
  rightAddon?: ReactNode;
};

export function Input({ leftAddon, rightAddon, ...props }: InputProps) {
  return <TextField left={leftAddon} right={rightAddon} inputClassName="py-0" {...props} />;
}
