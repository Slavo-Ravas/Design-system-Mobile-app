import { fireEvent, render, screen } from '@testing-library/react-native';

import { Input } from '../input/input';
import { Field } from './field';

test('gives its label and description to the control', async () => {
  await render(
    <Field label="Email" description="We never share it.">
      <Input />
    </Field>,
  );
  expect(screen.getByLabelText('Email')).toHaveProp('accessibilityHint', 'We never share it.');
});

test('shows the error instead of the description', async () => {
  await render(
    <Field label="Email" description="We never share it." errorText="Enter an email.">
      <Input />
    </Field>,
  );
  expect(screen.getByText('Enter an email.')).toBeOnTheScreen();
  expect(screen.queryByText('We never share it.')).toBeNull();
  expect(screen.getByLabelText('Email')).toHaveProp('accessibilityHint', 'Enter an email.');
});

test('disables the control', async () => {
  await render(
    <Field label="Email" disabled>
      <Input />
    </Field>,
  );
  expect(screen.getByLabelText('Email')).toBeDisabled();
});

test('the link is announced as a link', async () => {
  const onLinkPress = jest.fn();
  await render(
    <Field label="Password" linkText="Forgot?" onLinkPress={onLinkPress}>
      <Input />
    </Field>,
  );
  await fireEvent.press(screen.getByRole('link', { name: 'Forgot?' }));
  expect(onLinkPress).toHaveBeenCalledTimes(1);
});
