import { Badge, type BadgeProps, Item, ItemMedia, Text } from '@vacuumlabs/mobile-ui';
import { router } from 'expo-router';
import { GraduationCap, Laptop, type LucideIcon, Plane, Utensils } from 'lucide-react-native';
import { View } from 'react-native';

import type { Category, Expense, Status } from './api';
import { formatDate, formatMoney } from './format';

export const categoryIcon: Record<Category, LucideIcon> = { Travel: Plane, Food: Utensils, Equipment: Laptop, Education: GraduationCap };
const look: Record<Status, { label: string; variant: BadgeProps['variant'] }> = {
  pending: { label: 'Pending', variant: 'pending' },
  approved: { label: 'Approved', variant: 'success' },
  rejected: { label: 'Rejected', variant: 'error' },
};

export const StatusBadge = ({ status }: { status: Status }) => <Badge {...look[status]} />;

export function ExpenseRow({ expense }: { expense: Expense }) {
  return (
    <Item
      title={expense.title}
      description={formatDate(expense.date)}
      media={<ItemMedia icon={categoryIcon[expense.category]} boxed />}
      actions={
        <View className="items-end gap-1">
          <Text variant="small">{formatMoney(expense.amount)}</Text>
          <StatusBadge status={expense.status} />
        </View>
      }
      onPress={() => router.push({ pathname: '/expense/[id]', params: { id: expense.id } })}
    />
  );
}
