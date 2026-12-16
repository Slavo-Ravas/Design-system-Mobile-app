import { fireEvent, render, screen } from '@testing-library/react-native';

import { Pagination } from './pagination';

test('shows three pages around the current one', async () => {
  const onPageChange = jest.fn();
  await render(<Pagination page={5} pageCount={10} onPageChange={onPageChange} />);
  expect(screen.getByRole('button', { name: 'Page 5 of 10' })).toBeSelected();
  expect(screen.queryByText('7')).toBeNull();
  await fireEvent.press(screen.getByRole('button', { name: 'Next' }));
  expect(onPageChange).toHaveBeenCalledWith(6);
});

test('works with fewer than three pages', async () => {
  await render(<Pagination page={1} pageCount={2} onPageChange={jest.fn()} />);
  expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled();
  expect(screen.getByText('2')).toBeOnTheScreen();
  expect(screen.queryByText('3')).toBeNull();
});
