import { useForm } from '@tanstack/react-form';
import { Button, Field, Input, InputAddonButton, Text } from '@vacuumlabs/mobile-ui';
import { Eye, EyeOff } from 'lucide-react-native';
import { type ComponentRef, useRef, useState } from 'react';
import { KeyboardAvoidingView, ScrollView, type TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useSettings } from '../features/settings/store';

const checkEmail = (value: string) => (/^\S+@\S+\.\S+$/.test(value.trim()) ? undefined : 'Enter an email, for example anna@company.com.');
const checkPassword = (value: string) => (value.length >= 8 ? undefined : 'The password has at least 8 characters.');

/** Sample sign-in. Any email and any password of 8 characters work, nothing is sent anywhere. */
export default function SignIn() {
  const signIn = useSettings((state) => state.signIn);
  const { top, bottom } = useSafeAreaInsets();
  const password = useRef<ComponentRef<typeof TextInput>>(null);
  const [visible, setVisible] = useState(false);
  const form = useForm({
    defaultValues: { email: '', password: '' },
    onSubmit: async ({ value }) => {
      await new Promise((resolve) => setTimeout(resolve, 600));
      signIn(value.email.trim());
    },
  });
  return (
    <KeyboardAvoidingView behavior="padding" className="flex-1 bg-background">
      <ScrollView
        className="flex-1"
        contentContainerClassName="grow justify-center gap-8 px-4 py-8"
        contentContainerStyle={{ marginTop: top, marginBottom: bottom }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="gap-2">
          <Text variant="h2">Sign in</Text>
          <Text className="text-muted-foreground">Sample app. Use any email and a made-up password.</Text>
        </View>
        <View className="gap-6">
          <form.Field name="email" validators={{ onSubmit: ({ value }) => checkEmail(value) }}>
            {(field) => (
              <Field label="Email" errorText={field.state.meta.errors[0]}>
                <Input
                  value={field.state.value}
                  onChangeText={field.handleChange}
                  placeholder="anna@company.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="off"
                  returnKeyType="next"
                  submitBehavior="submit"
                  onSubmitEditing={() => password.current?.focus()}
                />
              </Field>
            )}
          </form.Field>
          <form.Field name="password" validators={{ onSubmit: ({ value }) => checkPassword(value) }}>
            {(field) => (
              <Field label="Password" description="At least 8 characters." errorText={field.state.meta.errors[0]}>
                <Input
                  ref={password}
                  value={field.state.value}
                  onChangeText={field.handleChange}
                  secureTextEntry={!visible}
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="off"
                  returnKeyType="go"
                  onSubmitEditing={() => void form.handleSubmit()}
                  rightAddon={
                    <InputAddonButton
                      variant="ghost"
                      leftIcon={visible ? EyeOff : Eye}
                      accessibilityLabel={visible ? 'Hide password' : 'Show password'}
                      onPress={() => setVisible(!visible)}
                    />
                  }
                />
              </Field>
            )}
          </form.Field>
        </View>
        <form.Subscribe selector={(state) => state.isSubmitting}>
          {(submitting) => <Button buttonText="Sign in" loading={submitting} onPress={() => void form.handleSubmit()} />}
        </form.Subscribe>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
