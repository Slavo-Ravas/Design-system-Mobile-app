import { cva } from 'class-variance-authority';
import type { LucideIcon } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, type PressableProps } from 'react-native';

import { cn } from '../../lib/cn';
import { Icon } from '../icon/icon';
import { Spinner } from '../spinner/spinner';
import { Text, TextClassContext } from '../text/text';

const container = cva(
  'flex-row items-center justify-center gap-2 rounded-md',
  {
    variants: {
      variant: {
        // In Figma only the background of Default fades. The other variants fade as a whole.
        default: 'bg-primary active:bg-primary/70',
        secondary: 'bg-secondary active:opacity-60',
        destructive: 'bg-destructive-fill active:opacity-60',
        outline: 'border border-input bg-field shadow-xs active:opacity-60',
        ghost: 'active:opacity-60',
        link: 'active:opacity-60',
      },
      version: { text: 'py-2', icon: '' },
      size: { large: '', medium: '', small: '' },
      inactive: { true: '', false: '' },
      focused: { true: 'ring-3 ring-focus-ring', false: '' },
    },
    compoundVariants: [
      { version: 'text', size: 'large', className: 'min-h-14 px-6' },
      { version: 'text', size: 'medium', className: 'min-h-control px-4' },
      { version: 'text', size: 'small', className: 'min-h-8 px-3' },
      { version: 'icon', size: 'large', className: 'size-10' },
      { version: 'icon', size: 'medium', className: 'size-9' },
      { version: 'icon', size: 'small', className: 'size-8' },
      // The border sits inside the button in Figma, so the padding gives up one point for it.
      { version: 'text', variant: 'outline', className: 'py-1.75' },
      { version: 'text', variant: 'outline', size: 'large', className: 'px-5.75' },
      { version: 'text', variant: 'outline', size: 'medium', className: 'px-3.75' },
      { version: 'text', variant: 'outline', size: 'small', className: 'px-2.75' },
      { variant: 'destructive', focused: true, className: 'ring-focus-ring-destructive' },
      { variant: 'default', inactive: true, className: 'bg-primary/50' },
      {
        variant: ['secondary', 'destructive', 'outline', 'ghost', 'link'],
        inactive: true,
        className: 'opacity-50',
      },
    ],
  },
);

const content = cva('shrink text-center font-sans-medium', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      secondary: 'text-secondary-foreground',
      destructive: 'text-destructive-foreground',
      outline: 'text-foreground',
      ghost: 'text-foreground',
      link: 'text-primary',
    },
    size: { large: 'text-base', medium: 'text-sm', small: 'text-xs' },
  },
});

// Extra touch area around buttons that look smaller than 48 points.
const HIT_SLOP = {
  text: { large: 0, medium: 0, small: 8 },
  icon: { large: 4, medium: 6, small: 8 },
} as const;

type Shared = Omit<PressableProps, 'children' | 'disabled' | 'role' | 'accessibilityRole'> & {
  /** @default 'large' */
  size?: 'large' | 'medium' | 'small';
  disabled?: boolean;
  /** Shows a spinner and ignores presses. */
  loading?: boolean;
  className?: string;
};

type TextButton = Shared & {
  version?: 'text';
  /** @default 'default' */
  variant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'ghost' | 'link';
  buttonText: string;
  leftIcon?: LucideIcon;
  rightIcon?: LucideIcon;
};

type IconButton = Shared & {
  version: 'icon';
  variant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'ghost';
  leftIcon: LucideIcon;
  rightIcon?: never;
  buttonText?: never;
  /** Says what the button does, because there is no visible text. */
  accessibilityLabel: string;
};

export type ButtonProps = TextButton | IconButton;

export function Button({
  size = 'large',
  variant = 'default',
  version = 'text',
  buttonText,
  leftIcon,
  rightIcon,
  disabled = false,
  loading = false,
  className,
  ...props
}: ButtonProps) {
  const inactive = disabled || loading;
  // Keyboard focus. The `focus:` class works only in a browser, so it is tracked here.
  const [focused, setFocused] = useState(false);
  return (
    <TextClassContext.Provider value={content({ variant, size })}>
      <Pressable
        hitSlop={HIT_SLOP[version][size]}
        // Android would otherwise fade the background and the text separately, which tints the text.
        needsOffscreenAlphaCompositing
        {...props}
        onFocus={(event) => {
          setFocused(true);
          props.onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          props.onBlur?.(event);
        }}
        role="button"
        disabled={inactive}
        accessibilityState={{ ...props.accessibilityState, disabled: inactive, busy: loading }}
        className={cn(container({ variant, version, size, inactive, focused: focused && !inactive }), className)}
      >
        {loading ? <Spinner size={4} /> : leftIcon && <Icon as={leftIcon} className="size-4" />}
        {version === 'text' && <Text>{buttonText}</Text>}
        {rightIcon && <Icon as={rightIcon} className="size-4" />}
      </Pressable>
    </TextClassContext.Provider>
  );
}
