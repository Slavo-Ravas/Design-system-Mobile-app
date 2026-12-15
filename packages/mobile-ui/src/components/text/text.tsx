import { cva, type VariantProps } from 'class-variance-authority';
import { createContext, useContext } from 'react';
import { Text as NativeText, type TextProps as NativeTextProps } from 'react-native';

import { cn } from '../../lib/cn';

const textVariants = cva('text-foreground', {
  variants: {
    variant: {
      h1: 'font-sans-bold text-4xl',
      h2: 'font-sans-semibold text-3xl',
      h3: 'font-sans-semibold text-2xl',
      h4: 'font-sans-semibold text-xl',
      p: 'font-sans text-base',
      lead: 'font-sans text-xl text-muted-foreground',
      large: 'font-sans-semibold text-lg',
      small: 'font-sans-medium text-sm',
      muted: 'font-sans-medium text-sm text-muted-foreground',
    },
  },
  defaultVariants: { variant: 'p' },
});

/** Lets a parent such as Button set the look of the text and icons inside it. */
export const TextClassContext = createContext<string | undefined>(undefined);

export type TextProps = NativeTextProps & VariantProps<typeof textVariants>;

export function Text({ className, variant, ...props }: TextProps) {
  const inherited = useContext(TextClassContext);
  const isHeading = variant === 'h1' || variant === 'h2' || variant === 'h3' || variant === 'h4';
  return (
    <NativeText
      role={isHeading ? 'heading' : undefined}
      className={cn(textVariants({ variant }), inherited, className)}
      {...props}
    />
  );
}
