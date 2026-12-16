import { render, screen } from '@testing-library/react-native';

import { Table } from './table';

test('shows headers, cells and the footer', async () => {
  await render(
    <Table
      caption="Invoices"
      rows={[{ id: 'INV1', amount: '250 €' }]}
      getRowKey={(row) => row.id}
      columns={[
        { key: 'id', label: 'Invoice', cell: (row) => row.id, footer: 'Total' },
        { key: 'amount', label: 'Amount', align: 'right', cell: (row) => row.amount, footer: '400 €' },
      ]}
    />
  );
  for (const text of ['Invoices', 'Invoice', 'INV1', '250 €', 'Total', '400 €']) expect(screen.getByText(text)).toBeOnTheScreen();
});
