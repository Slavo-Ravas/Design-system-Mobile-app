// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=244-2831
// source=packages/mobile-ui/src/components/bottom-sheet/bottom-sheet.tsx
// component=BottomSheet
import figma from 'figma';

const layer = figma.selectedInstance;
const variant =
  layer.getEnum('Variant', {
    'Full Screen': '\n  variant="fullScreen"',
    'Expandable Default': '\n  variant="expandable"',
    'Expandable Expanded': '\n  variant="expandable"',
  }) ?? '';
const title = layer.getBoolean('Show Header') ? '\n  title="Title"' : '';
const dragger = layer.getBoolean('Show Dragger') ? '' : '\n  showDragger={false}';
const footer = layer.getBoolean('Show Footer')
  ? `\n  footer={
    <BottomSheetFooter>
      <Button variant="outline" buttonText="Cancel" onPress={close} />
      <Button buttonText="Submit" onPress={submit} />
    </BottomSheetFooter>
  }`
  : '';

export default {
  id: 'bottom-sheet',
  example: figma.code`<BottomSheet
  open={open}
  onOpenChange={setOpen}${variant}${title}${dragger}${footer}
>
  {/* Content */}
</BottomSheet>`,
  imports: ["import { BottomSheet, BottomSheetFooter, Button } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
