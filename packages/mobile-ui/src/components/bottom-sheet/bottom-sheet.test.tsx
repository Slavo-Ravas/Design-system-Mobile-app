import { render } from '@testing-library/react-native';
import { BackHandler, Text } from 'react-native';

import { BottomSheet } from './bottom-sheet';

test('Back on Android closes an open sheet and is left alone otherwise', async () => {
  const listen = jest.spyOn(BackHandler, 'addEventListener');
  const onOpenChange = jest.fn();
  const sheet = (open: boolean) => (
    <BottomSheet open={open} onOpenChange={onOpenChange} title="Filter">
      <Text>Content</Text>
    </BottomSheet>
  );
  const { rerender } = await render(sheet(false));
  expect(listen).not.toHaveBeenCalled();
  await rerender(sheet(true));
  expect((listen.mock.calls[0]?.[1] as () => boolean)()).toBe(true);
  expect(onOpenChange).toHaveBeenCalledWith(false);
});
