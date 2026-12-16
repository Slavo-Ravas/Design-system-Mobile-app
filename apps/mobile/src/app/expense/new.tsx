import { useForm } from '@tanstack/react-form';
import { Button, DatePicker, Field, Input, Select, Text, Textarea, toast } from '@vacuumlabs/mobile-ui';
import { Keyboard } from 'react-native';

import { categories, type Category } from '../../features/expenses/api';
import { parseAmount } from '../../features/expenses/format';
import { useAddExpense } from '../../features/expenses/queries';
import { goBack } from '../../lib/go-back';
import { Screen } from '../../lib/screen';

const options = categories.map((value) => ({ value, label: value }));

export default function NewExpense() {
  const add = useAddExpense();
  const form = useForm({
    defaultValues: { title: '', amount: '', category: undefined as Category | undefined, date: new Date(), note: '' },
    onSubmit: async ({ value }) => {
      Keyboard.dismiss();
      try {
        await add.mutateAsync({
          title: value.title.trim(),
          amount: parseAmount(value.amount),
          category: value.category as Category,
          date: value.date.getTime(),
          note: value.note.trim() || undefined,
        });
      } catch {
        toast({ type: 'error', title: 'Not sent', description: 'Your text stays here. Check your connection and try again.' });
        return;
      }
      goBack();
      toast({ type: 'success', title: 'Expense sent for approval' });
    },
  });
  return (
    <Screen
      title="New expense"
      onBackPress={goBack}
      footer={
        <form.Subscribe selector={(state) => state.isSubmitting}>
          {(submitting) => <Button buttonText="Send for approval" loading={submitting} onPress={() => void form.handleSubmit()} />}
        </form.Subscribe>
      }
    >
      <form.Field name="title" validators={{ onSubmit: ({ value }) => (value.trim() ? undefined : 'Write what the money was for.') }}>
        {(field) => (
          <Field label="What for" errorText={field.state.meta.errors[0]}>
            <Input value={field.state.value} onChangeText={field.handleChange} placeholder="Train to Prague" maxLength={60} />
          </Field>
        )}
      </form.Field>
      <form.Field name="amount" validators={{ onSubmit: ({ value }) => (parseAmount(value) > 0 ? undefined : 'Enter an amount, for example 12.50.') }}>
        {(field) => (
          <Field label="Amount" errorText={field.state.meta.errors[0]}>
            <Input
              value={field.state.value}
              onChangeText={field.handleChange}
              placeholder="0.00"
              keyboardType="decimal-pad"
              leftAddon={<Text className="text-sm text-muted-foreground">€</Text>}
            />
          </Field>
        )}
      </form.Field>
      <form.Field name="category" validators={{ onSubmit: ({ value }) => (value ? undefined : 'Choose a category.') }}>
        {(field) => (
          <Field label="Category" errorText={field.state.meta.errors[0]}>
            <Select options={options} value={field.state.value} onValueChange={(value) => field.handleChange(value as Category)} placeholder="Choose" />
          </Field>
        )}
      </form.Field>
      <form.Field name="date">
        {(field) => (
          <Field label="Date">
            <DatePicker value={field.state.value} onValueChange={field.handleChange} max={new Date()} />
          </Field>
        )}
      </form.Field>
      <form.Field name="note">
        {(field) => (
          <Field label="Note" description="Optional. For example who was there.">
            <Textarea value={field.state.value} onChangeText={field.handleChange} maxLength={300} />
          </Field>
        )}
      </form.Field>
    </Screen>
  );
}
