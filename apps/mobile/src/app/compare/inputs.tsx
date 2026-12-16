import {
  Combobox,
  DatePicker,
  Field,
  Input,
  InputAddonButton,
  InputCheck,
  InputComplex,
  InputOTP,
  SearchBar,
  SearchInput,
  Text,
  Textarea,
  TimePicker,
  type DateRange,
  Button,
} from '@vacuumlabs/mobile-ui';
import { ArrowUp, CircleDashed } from 'lucide-react-native';
import { useState } from 'react';

import { CompareScreen } from '../../lib/compare-screen';

const cities = ['Bratislava', 'Prešov', 'Košice', 'Žilina', 'Trnava', 'Nitra'].map((label) => ({ value: label, label, icon: CircleDashed }));

/** Search, Input - Complex, one-time code, Combobox, dates and times, Textarea with addons. */
export default function CompareInputs() {
  const [query, setQuery] = useState('');
  const [phone, setPhone] = useState('900 123 456');
  const [name, setName] = useState('');
  const [code, setCode] = useState('123');
  const [city, setCity] = useState<string>();
  const [many, setMany] = useState<string[]>(['Nitra', 'Trnava']);
  const [date, setDate] = useState<Date>();
  const [range, setRange] = useState<DateRange>();
  const [time, setTime] = useState<string>();
  const [note, setNote] = useState('');
  return (
    <CompareScreen>
      <SearchBar className="-mx-4" placeholder="Search" value={query} onChangeText={setQuery} actionText="Cancel" />
      <SearchBar className="-mx-4" placeholder="Search" value={query} onChangeText={setQuery} onBackPress={() => {}} />
      <SearchInput placeholder="Loading" value="abc" loading onChangeText={() => {}} />
      <InputComplex label="Label" value={name} onChangeText={setName} />
      <InputComplex label="Phone" prefix="+421" value={phone} onChangeText={setPhone} rightAddon={<InputCheck />} />
      <InputComplex label="Label" error />
      <InputComplex label="Label" defaultValue="Value" disabled />
      <Field label="Code">
        <InputOTP value={code} onValueChange={setCode} />
      </Field>
      <InputOTP accessibilityLabel="Code" variant="simple" value={code} onValueChange={setCode} />
      <InputOTP accessibilityLabel="Code" variant="withSeparator" value={code} onValueChange={setCode} error />
      <InputOTP accessibilityLabel="Code" variant="withSpacing" value={code} onValueChange={setCode} disabled />
      <Field label="City">
        <Combobox placeholder="Choose a city" options={cities} value={city} onValueChange={setCity} />
      </Field>
      <Combobox
        multiple
        title="Cities"
        options={[
          { label: 'West', options: cities.slice(3) },
          { label: 'East', options: cities.slice(0, 3) },
        ]}
        value={many}
        onValueChange={setMany}
      />
      <DatePicker title="Date" value={date} onValueChange={setDate} />
      <DatePicker title="Stay" mode="range" iconPosition="right" value={range} onValueChange={setRange} />
      <TimePicker title="Time" value={time} onValueChange={setTime} />
      <Input accessibilityLabel="Coupon" placeholder="Coupon" rightAddon={<InputAddonButton buttonText="Button" onPress={() => {}} />} />
      <Textarea
        accessibilityLabel="Message"
        placeholder="Placeholder"
        value={note}
        onChangeText={setNote}
        bottomAddon={
          <>
            <Text variant="muted">{note.length}/280 characters</Text>
            <Button version="icon" size="small" leftIcon={ArrowUp} accessibilityLabel="Send" />
          </>
        }
      />
    </CompareScreen>
  );
}
