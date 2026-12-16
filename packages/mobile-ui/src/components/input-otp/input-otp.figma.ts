// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=81-141
// source=packages/mobile-ui/src/components/input-otp/input-otp.tsx
// component=InputOTP
import figma from 'figma';

const layer = figma.selectedInstance;
const variant =
  layer.getEnum('Variant', { 'With Separator': ' variant="withSeparator"', Simple: ' variant="simple"', 'With Spacing': ' variant="withSpacing"' }) ?? '';

export default {
  id: 'input-otp',
  example: figma.code`<Field label="Code from the SMS">
  <InputOTP${variant} value={code} onValueChange={setCode} onComplete={verify} />
</Field>`,
  imports: ["import { Field, InputOTP } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
