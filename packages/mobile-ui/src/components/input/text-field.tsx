import { BottomSheetTextInput } from '@gorhom/bottom-sheet';
import { type ComponentRef, type ReactNode, type Ref, useContext, useRef } from 'react';
import { Pressable, TextInput, type TextInputProps, View } from 'react-native';
import { withUniwind } from 'uniwind';

import { cn } from '../../lib/cn';
import { useFocus } from '../../lib/use-focus';
import { InSheetContext } from '../bottom-sheet/in-sheet-context';
import { useField } from '../field/field-context';
import { TextClassContext } from '../text/text';

// The sheet moves above the keyboard only for its own kind of input.
const SheetTextInput = withUniwind(BottomSheetTextInput) as unknown as typeof TextInput;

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

type Props = TextFieldProps & { multiline?: boolean; left?: ReactNode; right?: ReactNode; inputClassName?: string };

/** Shared by Input and Textarea. Not exported from the library. */
export function TextField({ ref, left, right, className, inputClassName, multiline = false, ...props }: Props) {
  const inner = useRef<InputRef>(null);
  const Native = useContext(InSheetContext) ? SheetTextInput : TextInput;
  const { error, disabled, ...a11y } = useField(props);
  const [focused, focusProps] = useFocus(props);
  const { error: _error, disabled: _disabled, ...rest } = props;
  return (
    <TextClassContext.Provider value="text-muted-foreground text-sm">
      {/* A tap on the padding or an addon also starts typing. Screen readers see only the input. */}
      <Pressable
        accessible={false}
        disabled={disabled}
        needsOffscreenAlphaCompositing
        onPress={() => inner.current?.focus()}
        className={cn(fieldBox({ active: focused, error, disabled }), multiline ? 'min-h-16' : 'min-h-control items-center', className)}
      >
        {left && <View>{left}</View>}
        <Native
          {...rest}
          {...focusProps}
          {...a11y}
          ref={(node: InputRef | null) => {
            inner.current = node;
            if (typeof ref === 'function') ref(node);
            else if (ref) ref.current = node;
          }}
          multiline={multiline}
          editable={!disabled}
          accessibilityState={{ ...props.accessibilityState, disabled }}
          placeholderTextColorClassName="accent-muted-foreground"
          selectionColorClassName="accent-primary"
          // On iOS a line height pushes the typed text below the middle of a one-line input.
          style={[multiline ? undefined : { lineHeight: undefined }, props.style]}
          className={cn('flex-1 self-stretch px-0 font-sans text-sm text-foreground', inputClassName)}
        />
        {right && <View>{right}</View>}
      </Pressable>
    </TextClassContext.Provider>
  );
}
