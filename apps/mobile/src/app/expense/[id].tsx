import { Alert, Button, Empty, Item, ItemGroup, ItemMedia, Skeleton, Text, toast } from '@vacuumlabs/mobile-ui';
import { useLocalSearchParams } from 'expo-router';
import { CalendarDays, ReceiptText, SearchX } from 'lucide-react-native';
import { View } from 'react-native';

import type { Expense } from '../../features/expenses/api';
import { categoryIcon, StatusBadge } from '../../features/expenses/expense-row';
import { formatDate, formatMoney } from '../../features/expenses/format';
import { useExpense, useRemoveExpense, useRestoreExpense } from '../../features/expenses/queries';
import { goBack } from '../../lib/go-back';
import { LoadError, Screen } from '../../lib/screen';

export default function ExpenseDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, isError, refetch } = useExpense(id);
  const remove = useRemoveExpense();
  const restore = useRestoreExpense();

  const withdraw = (expense: Expense) =>
    remove.mutate(expense.id, {
      onError: () => toast({ type: 'error', title: 'Not withdrawn', description: 'Check your connection and try again.' }),
      onSuccess: () => {
        goBack();
        toast({
          title: 'Expense withdrawn',
          action: {
            label: 'Undo',
            onPress: () =>
              restore.mutate(expense, { onError: () => toast({ type: 'error', title: 'Not restored', description: 'Check your connection and try again.' }) }),
          },
        });
      },
    });

  return (
    <Screen
      title="Expense"
      onBackPress={goBack}
      footer={data?.status === 'pending' && <Button variant="outline" buttonText="Withdraw" loading={remove.isPending} onPress={() => withdraw(data)} />}
    >
      {data ? (
        <>
          <View className="items-start gap-3">
            <Text variant="h2" selectable>{formatMoney(data.amount)}</Text>
            <StatusBadge status={data.status} />
          </View>
          {data.status === 'rejected' && <Alert variant="error" title="Rejected" description={data.note} />}
          <ItemGroup className="-mx-4">
            <Item title="What for" description={data.title} media={<ItemMedia icon={ReceiptText} boxed />} />
            <Item title="Category" description={data.category} media={<ItemMedia icon={categoryIcon[data.category]} boxed />} />
            <Item title="Date" description={formatDate(data.date)} media={<ItemMedia icon={CalendarDays} boxed />} />
          </ItemGroup>
          {data.status !== 'rejected' && (
            <View className="gap-1">
              <Text variant="small">Note</Text>
              {/* An empty optional value stays visible as a dash [F-04]. */}
              <Text className="text-muted-foreground">{data.note || '—'}</Text>
            </View>
          )}
        </>
      ) : data === null ? (
        !remove.isSuccess && <Empty icon={SearchX} title="Expense not found" description="It may have been withdrawn." />
      ) : isError ? (
        <LoadError onRetry={refetch} />
      ) : (
        <Skeleton variant="card" accessibilityLabel="Loading expense" />
      )}
    </Screen>
  );
}
