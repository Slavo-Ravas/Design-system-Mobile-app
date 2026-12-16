# Field

A label, help and error around one Input, Textarea or Select.

**Use it for** every control in a form.
**Do not use it for** Checkbox, RadioButton and Switch. They have their own `label` and `description`.

```tsx
<Field label="Password" description="At least 8 characters." errorText={error} linkText="Forgot your password?" onLinkPress={reset}>
  <Input secureTextEntry />
</Field>
```

## Good to know
- The control takes its name, hint, red border and `disabled` from the Field. Do not repeat them.
- `errorText` replaces `description` and is read aloud when it appears. Say how to fix the problem, not only that there is one.
- Checking the values belongs in the app, for example with TanStack Form.

## FieldSeparator

A line between groups of fields, with optional text such as "or continue with".

```tsx
<FieldSeparator text="or continue with" />
```
