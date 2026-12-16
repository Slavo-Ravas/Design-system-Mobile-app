import { createContext, type ReactNode, useContext } from 'react';
import { View } from 'react-native';

import { type ChoiceProps, ChoiceRow } from '../../lib/choice-row';
import { cn } from '../../lib/cn';

type Group = { value?: string; onValueChange: (value: string) => void; disabled: boolean };
const GroupContext = createContext<Group | null>(null);

export type RadioGroupProps = {
  value?: string;
  onValueChange: (value: string) => void;
  /** The question the options answer. Read by screen readers. */
  accessibilityLabel: string;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
};

export function RadioGroup({ value, onValueChange, disabled = false, className, ...props }: RadioGroupProps) {
  return (
    <GroupContext.Provider value={{ value, onValueChange, disabled }}>
      <View role="radiogroup" className={cn('gap-4', className)} {...props} />
    </GroupContext.Provider>
  );
}

export type RadioButtonProps = ChoiceProps & { value: string };

export function RadioButton({ value, disabled, ...props }: RadioButtonProps) {
  const group = useContext(GroupContext);
  if (!group) throw new Error('RadioButton must be inside RadioGroup.');
  const checked = group.value === value;
  return (
    <ChoiceRow
      {...props}
      role="radio"
      checked={checked}
      disabled={disabled ?? group.disabled}
      onPress={() => group.onValueChange(value)}
      control={checked && <View className="size-2 rounded-full bg-primary" />}
      controlClassName="size-4 items-center justify-center rounded-full border border-border bg-field shadow-xs"
      rowClassName="gap-3"
      boxClassName="rounded-lg"
      textClassName={props.description ? '-mt-0.5 gap-0.75' : '-my-0.5'}
    />
  );
}
