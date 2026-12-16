import { TextField, type TextFieldProps } from '../input/text-field';

export type TextareaProps = TextFieldProps;

/** Grows with the text. Limit it with `className="max-h-40"`, then it scrolls inside. */
export function Textarea(props: TextareaProps) {
  return <TextField multiline textAlignVertical="top" inputClassName="py-1.75" {...props} />;
}
