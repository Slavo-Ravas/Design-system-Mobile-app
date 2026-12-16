import { render, screen } from '@testing-library/react-native';

import { Textarea } from './textarea';

test('takes more than one line', async () => {
  await render(<Textarea accessibilityLabel="Message" />);
  expect(screen.getByLabelText('Message')).toHaveProp('multiline', true);
});
