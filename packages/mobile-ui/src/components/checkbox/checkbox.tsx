import { Check } from 'lucide-react-native';

import { type ChoiceProps, ChoiceRow } from '../../lib/choice-row';
import { cn } from '../../lib/cn';
import { Icon } from '../icon/icon';

export type CheckboxProps = ChoiceProps & {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
};

export function Checkbox({ checked, onCheckedChange, ...props }: CheckboxProps) {
  return (
    <ChoiceRow
      {...props}
      role="checkbox"
      checked={checked}
      onPress={() => onCheckedChange(!checked)}
      control={checked && <Icon as={Check} className="size-3.5 text-primary-foreground" />}
      controlClassName={cn(
        'size-4 items-center justify-center rounded border border-input bg-field shadow-xs',
        checked && 'border-primary bg-primary',
      )}
      rowClassName="gap-2"
      boxClassName="rounded-md"
      textClassName={props.description ? '-mt-0.5 gap-0.25' : '-my-0.5'}
    />
  );
}
