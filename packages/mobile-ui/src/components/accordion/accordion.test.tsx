import { fireEvent, render, screen } from '@testing-library/react-native';

import { Accordion } from './accordion';

const items = [
  { value: 'a', label: 'First', content: 'One' },
  { value: 'b', label: 'Second', content: 'Two' },
];

test('opens one item at a time', async () => {
  await render(<Accordion items={items} defaultOpen={['a']} />);
  expect(screen.getByRole('button', { name: 'First' })).toBeExpanded();
  await fireEvent.press(screen.getByRole('button', { name: 'Second' }));
  expect(screen.getByRole('button', { name: 'Second' })).toBeExpanded();
  expect(screen.getByRole('button', { name: 'First' })).toBeCollapsed();
});

test('keeps more items open with multiple', async () => {
  await render(<Accordion multiple items={items} defaultOpen={['a']} />);
  await fireEvent.press(screen.getByRole('button', { name: 'Second' }));
  expect(screen.getByRole('button', { name: 'First' })).toBeExpanded();
});
