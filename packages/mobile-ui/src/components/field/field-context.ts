import { createContext, useContext } from 'react';

type FieldState = { label?: string; hint?: string; error: boolean; disabled: boolean };

/** Lets Field tell the control inside it what it is called and whether it has an error. */
export const FieldContext = createContext<FieldState>({ error: false, disabled: false });

type ControlProps = { accessibilityLabel?: string; accessibilityHint?: string; error?: boolean; disabled?: boolean };

/** The control's own props win over what Field says. */
export function useField(props: ControlProps) {
  const field = useContext(FieldContext);
  return {
    accessibilityLabel: props.accessibilityLabel ?? field.label,
    accessibilityHint: props.accessibilityHint ?? field.hint,
    error: props.error ?? field.error,
    disabled: props.disabled ?? field.disabled,
  };
}
