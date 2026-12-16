# Card

Groups things that belong together.

**Use it for** a summary, an offer or a small form.
**Do not use it for** every row of a long list. Use rows with a Divider.

```tsx
<Card title="Monthly plan" description="Renews on 1 May" footer={<Button size="medium" buttonText="Change" />}>
  <Text>12 EUR</Text>
</Card>
```

The card itself cannot be pressed. Put a Button inside.
