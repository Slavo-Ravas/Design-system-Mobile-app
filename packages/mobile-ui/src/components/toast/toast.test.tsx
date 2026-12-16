import { act, fireEvent, render, screen } from '@testing-library/react-native';

import { toast } from './toast';
import { Toaster } from './toaster';

beforeEach(() => jest.useFakeTimers());
afterEach(async () => {
  await act(() => toast.dismiss());
  jest.useRealTimers();
});

test('shows a message, replaces it and hides it by itself', async () => {
  await render(<Toaster />);
  await act(() => void toast({ title: 'Saved' }));
  expect(screen.getByText('Saved')).toBeOnTheScreen();
  await act(() => void toast({ title: 'Sent' }));
  expect(screen.getByText('Sent')).toBeOnTheScreen();
  await act(() => jest.advanceTimersByTimeAsync(5000));
  expect(screen.queryByText('Sent')).toBeNull();
});

test('loading stays until it is dismissed', async () => {
  await render(<Toaster />);
  let id = 0;
  await act(() => void (id = toast({ type: 'loading', title: 'Uploading' })));
  await act(() => jest.advanceTimersByTimeAsync(60000));
  expect(screen.getByText('Uploading')).toBeOnTheScreen();
  await act(() => toast.dismiss(id - 1));
  expect(screen.getByText('Uploading')).toBeOnTheScreen();
  await act(() => toast.dismiss(id));
  expect(screen.queryByText('Uploading')).toBeNull();
});

test('runs the action and closes', async () => {
  const onPress = jest.fn();
  await render(<Toaster />);
  await act(() => void toast({ title: 'Deleted', action: { label: 'Undo', onPress } }));
  await fireEvent.press(screen.getByRole('button', { name: 'Undo' }));
  expect(onPress).toHaveBeenCalled();
  expect(screen.queryByText('Deleted')).toBeNull();
});
