// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=21033-11758
// source=packages/mobile-ui/src/components/tabs/tabs.tsx
// component=Tabs
import figma from 'figma';

const layer = figma.selectedInstance;
const variant = layer.getEnum('Style', { Underlined: ' variant="underlined"' }) ?? '';

export default {
  id: 'tabs',
  example: figma.code`<Tabs${variant} items={[{ value: "all", label: "All" }, { value: "unread", label: "Unread", badge: 3 }]} value={tab} onValueChange={setTab} />`,
  imports: ["import { Tabs } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
