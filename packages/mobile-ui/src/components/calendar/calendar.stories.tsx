import type { Meta, StoryObj } from '@storybook/react-native';
import { useState } from 'react';

import { storyFrame } from '../../lib/story-frame';
import { Calendar, type DateRange } from './calendar';
import { TimePresets } from './time-presets';

export default { title: 'Components/Calendar', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const Single: Story = {
  render: function Render() {
    const [date, setDate] = useState<Date | undefined>(new Date(2025, 0, 10));
    return <Calendar value={date} onValueChange={setDate} />;
  },
};

export const Range: Story = {
  render: function Render() {
    const [range, setRange] = useState<DateRange>({ from: new Date(2025, 0, 12), to: new Date(2025, 0, 22) });
    return <Calendar mode="range" value={range} onValueChange={setRange} />;
  },
};

export const TwoMonths: Story = {
  render: function Render() {
    const [range, setRange] = useState<DateRange>({ from: new Date(2025, 0, 12), to: new Date(2025, 0, 22) });
    return <Calendar mode="range" numberOfMonths={2} value={range} onValueChange={setRange} />;
  },
};

export const MonthAndYear: Story = {
  render: function Render() {
    const [date, setDate] = useState<Date | undefined>(new Date(2025, 0, 10));
    return <Calendar monthAndYearSelector showWeekNumbers weekStartsOn={1} locale="sk" value={date} onValueChange={setDate} />;
  },
};

export const LimitsAndPrices: Story = {
  render: function Render() {
    const [date, setDate] = useState<Date | undefined>(new Date(2025, 0, 10));
    return (
      <Calendar
        min={new Date(2025, 0, 5)}
        isUnavailable={(day) => day.getDate() === 15}
        extraText={(day) => `€${90 + (day.getDate() % 5) * 10}`}
        value={date}
        onValueChange={setDate}
      />
    );
  },
};

export const Times: Story = {
  render: function Render() {
    const [time, setTime] = useState('9:00');
    return (
      <TimePresets accessibilityLabel="Time" times={['9:00', '9:30', '10:00', '10:30', '11:00']} unavailable={['10:00']} value={time} onValueChange={setTime} />
    );
  },
};
