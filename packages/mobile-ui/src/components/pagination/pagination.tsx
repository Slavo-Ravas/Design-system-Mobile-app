import { ChevronLeft, ChevronRight, Ellipsis } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { BAR_TEXT_LIMIT } from '../../lib/bar-text';
import { cn } from '../../lib/cn';
import { useFocus } from '../../lib/use-focus';
import { Icon } from '../icon/icon';
import { Text } from '../text/text';

export type PaginationProps = {
  /** Current page, counted from 1. */
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  /** Writes Previous and Next next to the arrows. They need about 350 points of width. */
  showLabels?: boolean;
  /** Translate these. */
  previousLabel?: string;
  nextLabel?: string;
  formatPage?: (page: number, pageCount: number) => string;
  disabled?: boolean;
  className?: string;
};

export function Pagination({
  page,
  pageCount,
  onPageChange,
  showLabels = false,
  previousLabel = 'Previous',
  nextLabel = 'Next',
  formatPage = (current, total) => `Page ${current} of ${total}`,
  disabled = false,
  className,
}: PaginationProps) {
  // Three pages around the current one always fit on a phone.
  const start = Math.max(1, Math.min(page - 1, pageCount - 2));
  const pages = [start, start + 1, start + 2].filter((number) => number <= pageCount);
  const dots = (
    <View aria-hidden className="size-9 items-center justify-center">
      <Icon as={Ellipsis} className="size-4" />
    </View>
  );
  return (
    <View role="navigation" className={cn('flex-row items-center justify-center gap-1', className)}>
      <Step label={previousLabel} className={showLabels ? 'pr-3.75 pl-2.25' : undefined} disabled={disabled || page <= 1} onPress={() => onPageChange(page - 1)}>
        <Icon as={ChevronLeft} className="size-4" />
        {showLabels && <Label>{previousLabel}</Label>}
      </Step>
      {start > 1 && dots}
      {pages.map((number) => (
        <Step
          key={number}
          label={formatPage(number, pageCount)}
          selected={number === page}
          disabled={disabled}
          onPress={() => onPageChange(number)}
        >
          <Label>{number}</Label>
        </Step>
      ))}
      {start + 2 < pageCount && dots}
      <Step label={nextLabel} className={showLabels ? 'pr-2.25 pl-3.75' : undefined} disabled={disabled || page >= pageCount} onPress={() => onPageChange(page + 1)}>
        {showLabels && <Label>{nextLabel}</Label>}
        <Icon as={ChevronRight} className="size-4" />
      </Step>
    </View>
  );
}

const Label = ({ children }: { children: ReactNode }) => (
  <Text variant="small" maxFontSizeMultiplier={BAR_TEXT_LIMIT}>
    {children}
  </Text>
);

type StepProps = { label: string; selected?: boolean; disabled: boolean; onPress: () => void; className?: string; children: ReactNode };

function Step({ label, selected, disabled, onPress, className, children }: StepProps) {
  const [focused, focusProps] = useFocus({});
  return (
    <Pressable
      {...focusProps}
      role="button"
      accessibilityLabel={label}
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      // Neighbours are 4 points apart, so only the height can grow to 48.
      hitSlop={{ top: 6, bottom: 6, left: 2, right: 2 }}
      needsOffscreenAlphaCompositing
      onPress={onPress}
      className={cn(
        'min-h-9 min-w-9 flex-row items-center justify-center gap-1 rounded-md border border-transparent px-1.75 active:bg-accent',
        selected && 'border-input bg-field shadow-xs',
        disabled && 'opacity-50',
        focused && 'ring-3 ring-focus-ring',
        className,
      )}
    >
      {children}
    </Pressable>
  );
}
