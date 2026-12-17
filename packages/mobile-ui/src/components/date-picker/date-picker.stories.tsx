import type { Meta, StoryObj } from '@storybook/react-native';
import { useState } from 'react';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { type DateRange } from '../calendar/calendar';
import { DatePicker } from './date-picker';
import { TimePicker } from './time-picker';

export default { title: 'Components/DatePicker', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const One: Story = {
  render: function Render() {
    const [date, setDate] = useState<Date>();
    return <DatePicker title="Date" value={date} onValueChange={setDate} />;
  },
};

export const Range: Story = {
  render: function Render() {
    const [range, setRange] = useState<DateRange>({ from: new Date(2025, 0, 12), to: new Date(2025, 0, 22) });
    return <DatePicker title="Stay" mode="range" iconPosition="right" value={range} onValueChange={setRange} />;
  },
};

export const Time: Story = {
  render: function Render() {
    const [time, setTime] = useState<string>();
    return <TimePicker title="Time" value={time} onValueChange={setTime} />;
  },
};

export const TimeEveryQuarter: Story = {
  render: function Render() {
    const [time, setTime] = useState<string>();
    return <TimePicker title="Time" minuteInterval={15} value={time} onValueChange={setTime} />;
  },
};

export const States: Story = {
  render: () => (
    <View className="gap-4">
      <DatePicker title="Date" disabled onValueChange={() => {}} />
      <DatePicker title="Date" error onValueChange={() => {}} />
      <TimePicker title="Time" disabled onValueChange={() => {}} />
      <TimePicker title="Time" error onValueChange={() => {}} />
    </View>
  ),
};
