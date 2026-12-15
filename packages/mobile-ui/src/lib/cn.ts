import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      font: ['sans', 'sans-medium', 'sans-semibold', 'sans-bold'],
      spacing: ['control'],
    },
  },
});

/** Joins class names. When two classes set the same thing, the last one wins. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
