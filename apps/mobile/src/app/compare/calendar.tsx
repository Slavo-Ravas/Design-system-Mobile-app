import { Calendar, Carousel, CarouselItem, type DateRange, ScrollArea, Table, Badge, Text, TimePresets } from '@vacuumlabs/mobile-ui';
import { useState } from 'react';
import { View } from 'react-native';

import { CompareScreen } from '../../lib/compare-screen';

const january = new Date(2025, 0, 1);
const invoices = [
  { id: 'INV001', status: 'Paid', method: 'Credit card', amount: '250.00 €' },
  { id: 'INV002', status: 'Pending', method: 'PayPal', amount: '150.00 €' },
];

/** Calendar, Table, Carousel and Scroll Area. */
export default function CompareCalendar() {
  const [date, setDate] = useState(new Date(2025, 0, 10));
  const [range, setRange] = useState<DateRange>({ from: new Date(2025, 0, 12), to: new Date(2025, 1, 8) });
  const [time, setTime] = useState('9:00');
  return (
    <CompareScreen>
      <Calendar value={date} onValueChange={setDate} />
      <Calendar
        monthAndYearSelector
        showWeekNumbers
        weekStartsOn={1}
        locale="sk"
        value={date}
        onValueChange={setDate}
        isUnavailable={(d) => d.getDate() === 15}
      />
      <Calendar mode="range" numberOfMonths={2} defaultMonth={january} value={range} onValueChange={setRange} />
      <Calendar defaultMonth={january} value={date} onValueChange={setDate} extraText={(d) => `$${90 + (d.getDate() % 5) * 10}`} />
      <TimePresets
        accessibilityLabel="Time"
        times={['9:00', '9:30', '10:00', '10:30', '11:00', '11:30']}
        unavailable={['10:00']}
        value={time}
        onValueChange={setTime}
      />
      <Table
        caption="Caption text"
        rows={invoices}
        getRowKey={(row) => row.id}
        columns={[
          { key: 'id', label: 'Invoice', cell: (row) => row.id, width: 90, footer: 'Total' },
          { key: 'status', label: 'Status', cell: (row) => <Badge variant="outline" label={row.status} />, width: 100 },
          { key: 'method', label: 'Method', cell: (row) => row.method },
          { key: 'amount', label: 'Amount', cell: (row) => row.amount, align: 'right', footer: '400.00 €' },
        ]}
      />
      {([1, 2] as const).map((count) => (
        <Carousel key={count} itemsPerView={count}>
          {[1, 2, 3, 4].map((n) => (
            <CarouselItem key={n}>
              <View className="aspect-square items-center justify-center bg-muted">
                <Text variant="h2">{n}</Text>
              </View>
            </CarouselItem>
          ))}
        </Carousel>
      ))}
      <ScrollArea className="h-40" contentClassName="gap-2">
        {Array.from({ length: 12 }, (_, i) => (
          <Text key={i} className="text-sm">{`v1.2.0-beta.${50 - i}`}</Text>
        ))}
      </ScrollArea>
    </CompareScreen>
  );
}
