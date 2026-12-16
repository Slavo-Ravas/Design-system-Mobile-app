// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=22-1330
// source=packages/mobile-ui/src/components/accordion/accordion.tsx
// component=Accordion
import figma from 'figma';

export default {
  id: 'accordion',
  example: figma.code`<Accordion
  items={[
    { value: "delivery", label: "Delivery", content: "Two to three days." },
    { value: "returns", label: "Returns", content: "Within 14 days." },
  ]}
/>`,
  imports: ["import { Accordion } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
