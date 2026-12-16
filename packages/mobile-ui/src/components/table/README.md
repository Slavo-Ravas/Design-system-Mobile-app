# Table

Rows and columns of data.

**Use it for** a few columns people need to compare.
**Do not use it for** lists of things (Item, Card). On a phone a list is almost always better.

```tsx
<Table
  rows={invoices}
  getRowKey={(row) => row.id}
  columns={[
    { key: 'id', label: 'Invoice', cell: (row) => row.id },
    { key: 'amount', label: 'Amount', align: 'right', cell: (row) => row.amount },
  ]}
/>
```

**This is a web pattern.** When the columns do not fit, the table scrolls sideways. Put the most important column first.

All rows render at once, so keep it under about 50.
