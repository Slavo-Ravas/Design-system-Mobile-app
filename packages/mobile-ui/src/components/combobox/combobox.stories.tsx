import type { Meta, StoryObj } from '@storybook/react-native';
import { useState } from 'react';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { Field } from '../field/field';
import { Combobox } from './combobox';

export default { title: 'Components/Combobox', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

const cities = ['Bratislava', 'Prešov', 'Košice', 'Žilina', 'Trnava', 'Nitra'].map((label) => ({ value: label, label }));

export const One: Story = {
  render: function Render() {
    const [city, setCity] = useState<string>();
    return (
      <Field label="City">
        <Combobox placeholder="Choose a city" options={cities} value={city} onValueChange={setCity} />
      </Field>
    );
  },
};

export const More: Story = {
  render: function Render() {
    const [chosen, setChosen] = useState<string[]>(['Nitra']);
    return (
      <Combobox
        multiple
        title="Cities"
        options={[
          { label: 'East', options: cities.slice(1, 3) },
          { label: 'West', options: [...cities.slice(0, 1), ...cities.slice(3)] },
        ]}
        value={chosen}
        onValueChange={setChosen}
      />
    );
  },
};

export const States: Story = {
  render: () => (
    <View className="gap-4">
      <Combobox title="City" disabled options={cities} onValueChange={() => {}} />
      <Combobox title="City" error options={cities} onValueChange={() => {}} />
    </View>
  ),
};
