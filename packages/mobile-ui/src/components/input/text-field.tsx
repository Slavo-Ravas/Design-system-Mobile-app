import { BottomSheetTextInput } from '@gorhom/bottom-sheet';
import { type ComponentRef, type ReactNode, type Ref, useContext, useRef, useState } from 'react';
import { Pressable, TextInput, type TextInputProps, View } from 'react-native';
import { withUniwind } from 'uniwind';

import { cn } from '../../lib/cn';
import { useFocus } from '../../lib/use-focus';
import { InSheetContext } from '../bottom-sheet/sheet-context';
import { useField } from '../field/field-context';
import { Text, TextClassContext } from '../text/text';

// The sheet moves above the keyboard only for its own kind of input.
export const SheetTextInput = withUniwind(BottomSheetTextInput) as unknown as typeof TextInput;

type InputRef = ComponentRef<typeof TextInput>;

/** Border and background shared by Input, Textarea and Select. */
export const fieldBox = ({ active, error, disabled }: { active: boolean; error: boolean; disabled: boolean }) =>
  cn(
    'flex-row gap-2 rounded-md border border-input bg-field px-2.75 shadow-xs',
    active && 'border-primary shadow-none',
    error && 'border-destructive',
    disabled && 'opacity-50',
  );

export type TextFieldProps = Omit<TextInputProps, 'editable' | 'multiline' | 'placeholderTextColor'> & {
  disabled?: boolean;
  /** Red border. Inside a Field use its `errorText` instead. */
  error?: boolean;
  ref?: Ref<InputRef>;
  className?: string;
};

type Props = TextFieldProps & {
  multiline?: boolean;
  left?: ReactNode;
  right?: ReactNode;
  /** Rows above and below a multiline input. */
  top?: ReactNode;
  bottom?: ReactNode;
  /** Label inside the box. It moves up when the input is active or filled. */
  innerLabel?: string;
  prefix?: string;
  suffix?: string;
  inputClassName?: string;
};

/** Shared by Input, InputComplex, SearchInput and Textarea. Not exported from the library. */
export function TextField({
  ref,
  left,
  right,
  top,
  bottom,
  innerLabel,
  prefix,
  suffix,
  className,
  inputClassName,
  multiline = false,
  ...props
}: Props) {
  const inner = useRef<InputRef>(null);
  const Native = useContext(InSheetContext) ? SheetTextInput : TextInput;
  const { error, disabled, ...a11y } = useField(props);
  const [focused, focusProps] = useFocus(props);
  const { error: _error, disabled: _disabled, ...rest } = props;
  const [typed, setTyped] = useState(props.defaultValue ?? '');
  const raised = focused || Boolean(props.value ?? typed);
  const stacked = Boolean(top || bottom);

  const input = (
    <Native
      {...rest}
      {...focusProps}
      {...a11y}
      accessibilityLabel={a11y.accessibilityLabel ?? innerLabel}
      ref={(node: InputRef | null) => {
        inner.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      onChangeText={(text) => {
        setTyped(text);
        props.onChangeText?.(text);
      }}
      // The inner label stands where the placeholder would be.
      placeholder={innerLabel && !raised ? undefined : props.placeholder}
      multiline={multiline}
      editable={!disabled}
      accessibilityState={{ ...props.accessibilityState, disabled }}
      placeholderTextColorClassName="accent-muted-foreground"
      selectionColorClassName="accent-primary"
      // On iOS a line height pushes the typed text below the middle of a one-line input.
      style={[multiline ? undefined : { lineHeight: undefined }, props.style]}
      className={cn('flex-1 self-stretch px-0 font-sans text-sm text-foreground', inputClassName)}
    />
  );

  return (
    <TextClassContext.Provider value="text-muted-foreground text-sm">
      {/* A tap on the padding or an addon also starts typing. Screen readers see only the input. */}
      <Pressable
        accessible={false}
        disabled={disabled}
        needsOffscreenAlphaCompositing
        onPress={() => inner.current?.focus()}
        className={cn(fieldBox({ active: focused, error, disabled }), multiline ? 'min-h-16' : 'min-h-control items-center', stacked && 'flex-col gap-0', className)}
      >
        {top && <View className="flex-row items-center justify-between gap-2 pt-2.75 pb-1.5">{top}</View>}
        {stacked ? <View className="flex-row">{input}</View> : null}
        {left && <View>{left}</View>}
        {!stacked && innerLabel === undefined && input}
        {innerLabel !== undefined && (
          <View className={cn('flex-1 justify-center self-stretch', raised ? 'pt-0.5 pb-1' : 'py-0.75')}>
            <Text
              // The input already carries this name.
              accessibilityElementsHidden
              importantForAccessibility="no"
              pointerEvents="none"
              numberOfLines={1}
              className={cn(raised ? 'text-xs' : 'absolute inset-x-0 text-sm', focused && 'text-primary', error && 'text-destructive')}
            >
              {innerLabel}
            </Text>
            <View className={cn('flex-row items-center gap-2', raised ? 'min-h-5' : 'flex-1')}>
              {prefix && raised && <Text>{prefix}</Text>}
              {input}
              {suffix && raised && <Text>{suffix}</Text>}
            </View>
          </View>
        )}
        {right && <View>{right}</View>}
        {bottom && <View className="flex-row items-center justify-between gap-2 pt-1.5 pb-2.75">{bottom}</View>}
      </Pressable>
    </TextClassContext.Provider>
  );
}
