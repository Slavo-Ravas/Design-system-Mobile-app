import { FlashList } from '@shopify/flash-list';
import { Button, Chip, Divider, Empty, FloatingButton, SearchInput, Skeleton, TopBar } from '@vacuumlabs/mobile-ui';
import { router } from 'expo-router';
import { Plus, SearchX } from 'lucide-react-native';
import { useState } from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';

import { type Status, statuses } from '../../features/expenses/api';
import { ExpenseRow } from '../../features/expenses/expense-row';
import { useExpenses } from '../../features/expenses/queries';
import { LoadError } from '../../lib/screen';

const names: Record<Status, string> = { pending: 'Pending', approved: 'Approved', rejected: 'Rejected' };

export default function Expenses() {
  const { data, isError, refetch } = useExpenses();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<Status>();
  const [refreshing, setRefreshing] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const text = search.trim().toLowerCase();
  const shown = data?.filter((expense) => (!status || expense.status === status) && expense.title.toLowerCase().includes(text));

  const refresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  return (
    <View className="flex-1 bg-background">
      <TopBar title="Expenses" scroll={scrolled} />
      <View className="gap-3 pt-2 pb-3">
        <View className="px-4">
          <SearchInput value={search} onChangeText={setSearch} placeholder="Search expenses" />
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-2 px-4" keyboardShouldPersistTaps="handled">
          {statuses.map((name) => (
            <Chip key={name} label={names[name]} selected={status === name} onSelectedChange={(selected) => setStatus(selected ? name : undefined)} />
          ))}
        </ScrollView>
      </View>
      {isError && (
        <View className="px-4 pb-3">
          <LoadError onRetry={refetch} />
        </View>
      )}
      {shown ? (
        <FlashList
          data={shown}
          // A new expense belongs to the top. By default the list would keep its place and hide it.
          maintainVisibleContentPosition={{ disabled: true }}
          keyExtractor={(expense) => expense.id}
          renderItem={({ item }) => <ExpenseRow expense={item} />}
          ItemSeparatorComponent={Divider}
          // Room for the floating button under the last row.
          ListFooterComponent={<View className="h-24" />}
          ListEmptyComponent={
            <View className="px-4 pt-8">
              <Empty icon={SearchX} title="Nothing found" description="Try another word or turn off the filter.">
                <Button
                  size="medium"
                  variant="outline"
                  buttonText="Show all"
                  onPress={() => {
                    setSearch('');
                    setStatus(undefined);
                  }}
                />
              </Empty>
            </View>
          }
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          scrollEventThrottle={32}
          onScroll={(event) => setScrolled(event.nativeEvent.contentOffset.y > 4)}
        />
      ) : (
        !isError && (
          <View className="gap-8 px-4 pt-4">
            {[1, 2, 3, 4, 5].map((n) => (
              <Skeleton key={n} accessibilityLabel="Loading expenses" />
            ))}
          </View>
        )
      )}
      <FloatingButton className="absolute right-4 bottom-4" leftIcon={Plus} accessibilityLabel="New expense" onPress={() => router.push('/expense/new')} />
    </View>
  );
}
