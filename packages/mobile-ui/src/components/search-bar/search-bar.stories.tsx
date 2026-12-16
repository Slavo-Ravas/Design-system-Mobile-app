import type { Meta, StoryObj } from '@storybook/react-native';
import { useState } from 'react';
import { View } from 'react-native';

import { storyFrame } from '../../lib/story-frame';
import { SearchBar, SearchTopBar } from './search-bar';
import { SearchInput } from './search-input';

export default { title: 'Components/SearchBar', decorators: [storyFrame] } satisfies Meta;
type Story = StoryObj;

export const Input: Story = {
  render: function Render() {
    const [query, setQuery] = useState('');
    return <SearchInput placeholder="Search" value={query} onChangeText={setQuery} />;
  },
};

export const States: Story = {
  render: () => (
    <View className="gap-4">
      <SearchInput placeholder="Search" value="Geist" loading onChangeText={() => {}} />
      <SearchInput placeholder="Search" value="" disabled onChangeText={() => {}} />
    </View>
  ),
};

export const Bar: Story = {
  render: function Render() {
    const [query, setQuery] = useState('');
    return (
      <View className="gap-4">
        <SearchBar placeholder="Search" value={query} onChangeText={setQuery} actionText="Cancel" onActionPress={() => setQuery('')} />
        <SearchBar placeholder="Search" value={query} onChangeText={setQuery} onBackPress={() => {}} />
      </View>
    );
  },
};

export const TopBar: Story = {
  render: function Render() {
    const [query, setQuery] = useState('');
    return (
      <View className="gap-4">
        <SearchTopBar placeholder="Search" value={query} onChangeText={setQuery} onBackPress={() => {}} />
        <SearchTopBar scroll placeholder="Search" value={query} onChangeText={setQuery} onBackPress={() => {}} />
      </View>
    );
  },
};
