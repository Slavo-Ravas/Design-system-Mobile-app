import { ChevronsUpDown, type LucideIcon } from 'lucide-react-native';
import { Fragment, useState } from 'react';
import { Keyboard, Pressable, View } from 'react-native';

import { cn } from '../../lib/cn';
import { OptionGroupLabel, OptionRow } from '../../lib/option-row';
import { useFocus } from '../../lib/use-focus';
import { Avatar, type AvatarProps } from '../avatar/avatar';
import { BottomSheet } from '../bottom-sheet/bottom-sheet';
import { useField } from '../field/field-context';
import { Icon } from '../icon/icon';
import { fieldBox } from '../input/text-field';
import { SearchInput } from '../search-bar/search-input';
import { Text } from '../text/text';

export type ComboboxOption = {
  value: string;
  label: string;
  icon?: LucideIcon;
  avatar?: Pick<AvatarProps, 'source' | 'fallbackText'>;
  disabled?: boolean;
};
export type ComboboxGroup = { label: string; options: ComboboxOption[] };

type Single = { multiple?: false; value?: string; onValueChange: (value: string) => void };
type Multiple = { multiple: true; value: string[]; onValueChange: (value: string[]) => void };

export type ComboboxProps = (Single | Multiple) & {
  options: ComboboxOption[] | ComboboxGroup[];
  placeholder?: string;
  /** Title of the sheet. Inside a Field its label is used. */
  title?: string;
  /** Translate these. */
  searchPlaceholder?: string;
  emptyText?: string;
  closeLabel?: string;
  disabled?: boolean;
  /** Red border. Inside a Field use its `errorText` instead. */
  error?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  className?: string;
};

/** "Presov" also finds "Prešov". */
const plain = (text: string) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const media = ({ icon, avatar }: ComboboxOption) =>
  avatar ? <Avatar size={5} {...avatar} /> : icon ? <Icon as={icon} className="size-4 text-muted-foreground" /> : null;

export function Combobox({
  options,
  placeholder,
  title,
  searchPlaceholder = 'Search',
  emptyText = 'No results',
  closeLabel,
  className,
  ...props
}: ComboboxProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const { error, disabled, accessibilityLabel, accessibilityHint } = useField(props);
  const [focused, focusProps] = useFocus({});

  const chosen = props.multiple ? props.value : props.value === undefined ? [] : [props.value];
  const groups: { label?: string; options: ComboboxOption[] }[] = options.map((o) => ('options' in o ? o : { options: [o] }));
  const selected = groups.flatMap((g) => g.options).filter((o) => chosen.includes(o.value));
  const text = selected.map((o) => o.label).join(', ') || placeholder;
  const found = groups
    .map((g) => ({ ...g, options: g.options.filter((o) => plain(o.label).includes(plain(query.trim()))) }))
    .filter((g) => g.options.length > 0);

  const change = (next: boolean) => {
    setOpen(next);
    if (!next) setQuery('');
  };
  const choose = (value: string) => {
    if (props.multiple) {
      props.onValueChange(chosen.includes(value) ? chosen.filter((v) => v !== value) : [...chosen, value]);
    } else {
      props.onValueChange(value);
      Keyboard.dismiss();
      change(false);
    }
  };

  return (
    <>
      <Pressable
        {...focusProps}
        role="combobox"
        disabled={disabled}
        accessibilityLabel={accessibilityLabel ?? title}
        accessibilityValue={{ text }}
        accessibilityHint={accessibilityHint}
        accessibilityState={{ disabled, expanded: open }}
        needsOffscreenAlphaCompositing
        onPress={() => {
          Keyboard.dismiss();
          setOpen(true);
        }}
        className={cn(fieldBox({ active: open || focused, error, disabled }), 'min-h-control items-center px-3.75 py-1.75', className)}
      >
        {selected.length === 1 && selected[0] && media(selected[0])}
        <Text numberOfLines={2} className={cn('flex-1 font-sans-medium text-sm', selected.length === 0 && 'text-muted-foreground')}>
          {text}
        </Text>
        <View className="opacity-50">
          <Icon as={ChevronsUpDown} className="size-4" />
        </View>
      </Pressable>
      {/* Full height, so the sheet does not jump while the list gets shorter. */}
      <BottomSheet variant="fullScreen" open={open} onOpenChange={change} title={title ?? accessibilityLabel} closeLabel={closeLabel} className="gap-0 px-3 pt-0">
        <SearchInput value={query} onChangeText={setQuery} placeholder={searchPlaceholder} className="mx-2 mb-2" />
        {found.length === 0 && <Text className="px-3 py-6 text-center text-sm text-muted-foreground">{emptyText}</Text>}
        {found.map((group, index) => (
          <Fragment key={group.label ?? index}>
            {group.label && <OptionGroupLabel>{group.label}</OptionGroupLabel>}
            {group.options.map((option) => (
              <OptionRow
                key={option.value}
                role={props.multiple ? 'checkbox' : 'radio'}
                label={option.label}
                media={media(option)}
                disabled={option.disabled}
                checked={chosen.includes(option.value)}
                onPress={() => choose(option.value)}
              />
            ))}
          </Fragment>
        ))}
      </BottomSheet>
    </>
  );
}
