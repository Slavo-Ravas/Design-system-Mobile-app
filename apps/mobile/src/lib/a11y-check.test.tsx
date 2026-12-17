import { Button, Switch } from '@vacuumlabs/mobile-ui';
import { render } from '@testing-library/react-native';
import { Plus } from 'lucide-react-native';
// The first test needs raw React Native elements: they are the mistakes the check must find.
// eslint-disable-next-line mobile-ui/use-library-components
import { Image, Pressable, Text, TextInput, View } from 'react-native';

import { a11yProblems } from './a11y-check';

beforeEach(() => void jest.spyOn(console, 'warn').mockImplementation(() => {}));

test('finds what screen readers miss', async () => {
  await render(
    <View>
      <Pressable onPress={() => {}}>
        <Text>Save</Text>
      </Pressable>
      <Pressable onPress={() => {}} role="button" />
      <Pressable onPress={() => {}} role="switch" accessibilityLabel="Wi-Fi" />
      <TextInput placeholder="anna@company.com" />
      <Image source={{ uri: 'https://example.com/a.png' }} />
      <Pressable onPress={() => {}} role="button" accessibilityLabel="Row">
        <Pressable onPress={() => {}} role="button" accessibilityLabel="Delete" />
      </Pressable>
    </View>,
  );
  expect(a11yProblems()).toEqual([
    'View "Save": can be pressed but has no role (button, link, tab, switch…)',
    'button: has no name. Give it a label (icon-only buttons need accessibilityLabel)',
    'switch "Wi-Fi": does not say if it is checked',
    'field "anna@company.com": has no label. Put it in a Field with a label, or give it accessibilityLabel (a placeholder is not a label)',
    'Image: an image without a description. Describe it, or hide it from screen readers if it is decoration',
    'button "Delete": is inside button "Row", so screen readers cannot reach it on its own',
  ]);
});

test('library components pass', async () => {
  await render(
    <View>
      <Button buttonText="Save" onPress={() => {}} />
      <Button version="icon" leftIcon={Plus} accessibilityLabel="New expense" onPress={() => {}} />
      <Switch checked onCheckedChange={() => {}} label="Notifications" />
      <Image source={{ uri: 'https://example.com/a.png' }} accessible={false} />
    </View>,
  );
  expect(a11yProblems()).toEqual([]);
});
