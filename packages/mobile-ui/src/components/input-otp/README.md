# InputOTP

Boxes for a code from an SMS or an authenticator.

**Use it for** one-time codes and PINs.
**Do not use it for** passwords or numbers of unknown length (Input).

```tsx
<Field label="Code from the SMS">
  <InputOTP value={code} onValueChange={setCode} onComplete={verify} />
</Field>
```

It is one real input with boxes drawn over it, so the code from an SMS is suggested above the keyboard and pasting works. Screen readers hear one field. It accepts digits only. The variants differ just in how the boxes are grouped.
