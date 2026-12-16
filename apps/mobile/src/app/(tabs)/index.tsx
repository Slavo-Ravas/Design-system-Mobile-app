import { BarChart, Button, Card, ChartCard, Empty, ItemGroup, Skeleton, Text } from '@vacuumlabs/mobile-ui';
import { router } from 'expo-router';
import { Plus, ReceiptText } from 'lucide-react-native';
import { View } from 'react-native';

import { ExpenseRow } from '../../features/expenses/expense-row';
import { byMonth, formatMoney } from '../../features/expenses/format';
import { useExpenses } from '../../features/expenses/queries';
import { LoadError, Screen } from '../../lib/screen';

export default function Overview() {
  const { data, isError, refetch } = useExpenses();
  const add = () => router.push('/expense/new');
  return (
    <Screen title="Overview" actionButtons={[{ icon: Plus, accessibilityLabel: 'New expense', onPress: add }]}>
      {isError && <LoadError onRetry={refetch} />}
      {!data && !isError && <Skeleton variant="card" accessibilityLabel="Loading overview" />}
      {data?.length === 0 && (
        <Empty icon={ReceiptText} title="No expenses yet" description="Add the first one and it appears here.">
          <Button buttonText="New expense" onPress={add} />
        </Empty>
      )}
      {data && data.length > 0 && <Summary expenses={data} />}
    </Screen>
  );
}

function Summary({ expenses }: { expenses: NonNullable<ReturnType<typeof useExpenses>['data']> }) {
  const waiting = expenses.filter((expense) => expense.status === 'pending');
  const counted = expenses.filter((expense) => expense.status !== 'rejected');
  return (
    <>
      <Card title="Waiting for approval" description={waiting.length === 1 ? '1 expense' : `${waiting.length} expenses`}>
        <Text variant="h2">{formatMoney(waiting.reduce((total, expense) => total + expense.amount, 0))}</Text>
      </Card>
      <ChartCard title="Spending" description="Last five months, without rejected expenses">
        <BarChart accessibilityLabel="Spending by month in euros" data={byMonth(counted)} series={[{ label: 'Amount in €' }]} showValues showLegend={false} />
      </ChartCard>
      <View className="gap-2">
        <View className="flex-row items-center justify-between gap-2">
          <Text variant="large" role="heading" className="shrink">
            Latest
          </Text>
          <Button variant="link" size="small" buttonText="See all" onPress={() => router.navigate('/expenses')} />
        </View>
        <ItemGroup className="-mx-4">
          {expenses.slice(0, 3).map((expense) => (
            <ExpenseRow key={expense.id} expense={expense} />
          ))}
        </ItemGroup>
      </View>
    </>
  );
}
