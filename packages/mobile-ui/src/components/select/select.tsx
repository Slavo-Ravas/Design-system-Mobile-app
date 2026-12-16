import { ChevronDown, type LucideIcon } from 'lucide-react-native';
import { Fragment, useState } from 'react';
import { Keyboard, Pressable } from 'react-native';

import { cn } from '../../lib/cn';
import { OptionGroupLabel, OptionRow } from '../../lib/option-row';
import { useFocus } from '../../lib/use-focus';
import { BottomSheet } from '../bottom-sheet/bottom-sheet';
import { useField } from '../field/field-context';
import { Icon } from '../icon/icon';
import { fieldBox } from '../input/text-field';
import { Text } from '../text/text';

export type SelectOption = { value: string; label: string; disabled?: boolean };
export type SelectGroup = { label: string; options: SelectOption[] };

export type SelectProps = {
  /** Options, or groups of options with a heading. */
  options: SelectOption[] | SelectGroup[];
  value?: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  icon?: LucideIcon;
  /** Title of the sheet. Inside a Field its label is used. */
  title?: string;
  disabled?: boolean;
  /** Red border. Inside a Field use its `errorText` instead. */
  error?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  /** Read by screen readers on the close button. Translate it. */
  closeLabel?: string;
  className?: string;
};

export function Select({ options, value, onValueChange, placeholder, icon, title, closeLabel, className, ...props }: SelectProps) {
  const [open, setOpen] = useState(false);
  const { error, disabled, accessibilityLabel, accessibilityHint } = useField(props);
  const [focused, focusProps] = useFocus({});
  const groups: { label?: string; options: SelectOption[] }[] = options.map((o) => ('options' in o ? o : { options: [o] }));
  const selected = groups.flatMap((g) => g.options).find((o) => o.value === value);
  const name = accessibilityLabel ?? title;

  return (
    <>
      <Pressable
        {...focusProps}
        role="combobox"
        disabled={disabled}
        accessibilityLabel={name}
        accessibilityValue={{ text: selected?.label ?? placeholder }}
        accessibilityHint={accessibilityHint}
        accessibilityState={{ disabled, expanded: open }}
        needsOffscreenAlphaCompositing
        onPress={() => {
          Keyboard.dismiss();
          setOpen(true);
        }}
        className={cn(fieldBox({ active: open || focused, error, disabled }), 'min-h-control items-center py-1.75', className)}
      >
        {icon && <Icon as={icon} className="size-4 text-muted-foreground" />}
        <Text className={cn('flex-1 text-sm', !selected && 'text-muted-foreground')}>{selected?.label ?? placeholder}</Text>
        <Icon as={ChevronDown} className="size-4 text-muted-foreground" />
      </Pressable>
      <BottomSheet open={open} onOpenChange={setOpen} title={title ?? accessibilityLabel} closeLabel={closeLabel} className="gap-0 px-3 pt-0">
        {groups.map((group, index) => (
          <Fragment key={group.label ?? index}>
            {group.label && <OptionGroupLabel>{group.label}</OptionGroupLabel>}
            {group.options.map((option) => (
              <OptionRow
                key={option.value}
                role="radio"
                label={option.label}
                disabled={option.disabled}
                checked={option.value === value}
                onPress={() => {
                  onValueChange(option.value);
                  setOpen(false);
                }}
              />
            ))}
          </Fragment>
        ))}
      </BottomSheet>
    </>
  );
}
