// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=325-388
// source=packages/mobile-ui/src/components/table/table.tsx
// component=Table
import figma from 'figma';

const layer = figma.selectedInstance;
const caption = layer.getBoolean('Show Caption') ? `\n  caption="${layer.getString('Caption Text')}"` : '';

export default {
  id: 'table',
  example: figma.code`<Table
  rows={invoices}
  getRowKey={(row) => row.id}${caption}
  columns={[
    { key: "id", label: "Invoice", cell: (row) => row.id },
    { key: "amount", label: "Amount", align: "right", cell: (row) => row.amount },
  ]}
/>`,
  imports: ["import { Table } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
