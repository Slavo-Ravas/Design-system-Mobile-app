import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';

import { cn } from '../../lib/cn';
import { Text } from '../text/text';

export type TableColumn<Row> = {
  key: string;
  label: string;
  /** Text, or any small component such as Badge, Switch or Avatar. */
  cell: (row: Row) => ReactNode;
  /** In points. */
  width?: number;
  /** Numbers read best on the right. */
  align?: 'left' | 'right';
  /** Last row, for example a total. */
  footer?: ReactNode;
};

export type TableProps<Row> = {
  columns: TableColumn<Row>[];
  rows: Row[];
  getRowKey: (row: Row) => string;
  caption?: string;
  className?: string;
};

const text = (value: ReactNode) => typeof value === 'string' || typeof value === 'number';

/** Scrolls sideways when the columns do not fit. */
export function Table<Row>({ columns, rows, getRowKey, caption, className }: TableProps<Row>) {
  const hasFooter = columns.some((column) => column.footer !== undefined);
  const cells = (get: (column: TableColumn<Row>) => ReactNode, style: string) =>
    columns.map((column, index) => {
      const value = get(column);
      return (
        <View
          key={column.key}
          style={{ width: column.width ?? 120, flexGrow: column.width ?? 120 }}
          className={cn('justify-center p-2', column.align === 'right' && 'items-end')}
        >
          {text(value) ? <Text className={cn('text-sm', column.align === 'right' && 'text-right', index === 0 && 'font-sans-medium', style)}>{value}</Text> : value}
        </View>
      );
    });
  // Screen readers get a row as one sentence: "Invoice: INV001, Amount: 250 €".
  const sentence = (row: Row) => {
    const values = columns.map((column) => column.cell(row));
    return values.every(text) ? columns.map((column, i) => `${column.label}: ${String(values[i])}`).join(', ') : undefined;
  };

  return (
    <View className={cn('gap-4', className)}>
      <ScrollView horizontal contentContainerClassName="min-w-full">
        <View className="grow">
          <View className="min-h-10 flex-row border-b border-border">{cells((column) => column.label, 'font-sans-medium')}</View>
          {rows.map((row, index) => {
            const label = sentence(row);
            return (
              <View
                key={getRowKey(row)}
                accessible={Boolean(label)}
                accessibilityLabel={label}
                className={cn('min-h-13 flex-row', (index < rows.length - 1 || hasFooter) && 'border-b border-border')}
              >
                {cells((column) => column.cell(row), '')}
              </View>
            );
          })}
          {hasFooter && <View className="min-h-13 flex-row bg-muted/50">{cells((column) => column.footer, 'font-sans-medium')}</View>}
        </View>
      </ScrollView>
      {caption && <Text className="text-center text-sm text-muted-foreground">{caption}</Text>}
    </View>
  );
}
