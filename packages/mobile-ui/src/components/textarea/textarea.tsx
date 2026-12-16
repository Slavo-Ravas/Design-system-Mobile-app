import type { ReactNode } from 'react';

import { TextField, type TextFieldProps } from '../input/text-field';

export type TextareaProps = TextFieldProps & {
  /** A row above the text. */
  topAddon?: ReactNode;
  /** A row under the text, for example a counter and a send button. */
  bottomAddon?: ReactNode;
};

/** Grows with the text. Limit it with `className="max-h-40"`, then it scrolls inside. */
export function Textarea({ topAddon, bottomAddon, ...props }: TextareaProps) {
  return (
    <TextField
      multiline
      textAlignVertical="top"
      top={topAddon}
      bottom={bottomAddon}
      inputClassName={topAddon || bottomAddon ? 'min-h-16 py-2.75' : 'py-1.75'}
      {...props}
    />
  );
}
