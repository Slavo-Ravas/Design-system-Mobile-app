import { Check, ChevronDown, type LucideIcon } from 'lucide-react-native';
import { Fragment, useState } from 'react';
import { Keyboard, Pressable } from 'react-native';

import { cn } from '../../lib/cn';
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
            {group.label && (
              <Text role="heading" className="px-3 py-1.5 font-sans-medium text-xs text-muted-foreground">
                {group.label}
              </Text>
            )}
            {group.options.map((option) => {
              const checked = option.value === value;
              return (
                <Pressable
                  key={option.value}
                  role="radio"
                  disabled={option.disabled}
                  accessibilityState={{ checked, disabled: option.disabled }}
                  needsOffscreenAlphaCompositing
                  onPress={() => {
                    onValueChange(option.value);
                    setOpen(false);
                  }}
                  className={cn(
                    'min-h-control flex-row items-center gap-2 rounded-sm px-3 py-2 active:bg-accent',
                    checked && 'bg-accent',
                    option.disabled && 'opacity-50',
                  )}
                >
                  <Text className="flex-1 text-sm">{option.label}</Text>
                  {checked && <Icon as={Check} className="size-4" />}
                </Pressable>
              );
            })}
          </Fragment>
        ))}
      </BottomSheet>
    </>
  );
}
