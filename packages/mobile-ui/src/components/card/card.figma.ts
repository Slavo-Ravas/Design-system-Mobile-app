// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=17374-183180
// source=packages/mobile-ui/src/components/card/card.tsx
// component=Card
import figma from 'figma';

const layer = figma.selectedInstance;
const header = layer.getBoolean('Card Header')
  ? `\n  title="${layer.getString('Card Title')}"\n  description="${layer.getString('Card Description')}"`
  : '';
const footer = layer.getBoolean('Card Footer') ? '\n  footer={<Button size="medium" buttonText="Continue" />}' : '';

export default {
  id: 'card',
  example: figma.code`<Card${header}${footer}
>
  {/* Content */}
</Card>`,
  imports: ["import { Button, Card } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
