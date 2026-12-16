import type { Meta, StoryObj } from '@storybook/react-native';

import { storyFrame } from '../../lib/story-frame';
import { Badge } from '../badge/badge';
import { Table } from './table';

export default { title: 'Components/Table', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

const rows = [
  { id: 'INV001', method: 'Card', status: 'Paid', amount: '250 €' },
  { id: 'INV002', method: 'PayPal', status: 'Pending', amount: '150 €' },
];

export const Default: Story = {
  render: () => (
    <Table
      caption="Invoices this month"
      rows={rows}
      getRowKey={(row) => row.id}
      columns={[
        { key: 'id', label: 'Invoice', cell: (row) => row.id, footer: 'Total' },
        { key: 'method', label: 'Method', cell: (row) => row.method },
        { key: 'status', label: 'Status', cell: (row) => <Badge variant="outline" label={row.status} /> },
        { key: 'amount', label: 'Amount', align: 'right', cell: (row) => row.amount, footer: '400 €' },
      ]}
    />
  ),
};
