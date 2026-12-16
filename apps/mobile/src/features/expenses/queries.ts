import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { addExpense, fetchExpenses, removeExpense, restoreExpense } from './api';

const key = ['expenses'];

export const useExpenses = () => useQuery({ queryKey: key, queryFn: fetchExpenses });

export const useExpense = (id: string) => useQuery({ queryKey: key, queryFn: fetchExpenses, select: (all) => all.find((expense) => expense.id === id) ?? null });

function useChange<T>(mutationFn: (input: T) => Promise<void>) {
  const client = useQueryClient();
  return useMutation({ mutationFn, onSuccess: () => client.invalidateQueries({ queryKey: key }) });
}

export const useAddExpense = () => useChange(addExpense);
export const useRemoveExpense = () => useChange(removeExpense);
export const useRestoreExpense = () => useChange(restoreExpense);
