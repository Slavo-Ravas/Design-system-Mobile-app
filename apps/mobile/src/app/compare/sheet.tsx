import { BottomSheet, BottomSheetFooter, Button, Field, Input, Text } from '@vacuumlabs/mobile-ui';
import { useState } from 'react';

import { CompareScreen } from '../../lib/compare-screen';

const variants = ['default', 'fullScreen', 'expandable'] as const;

/** Every Bottom Sheet variant, with an input to try the keyboard. */
export default function CompareSheet() {
  const [open, setOpen] = useState<(typeof variants)[number] | 'long'>();
  const close = () => setOpen(undefined);
  return (
    <CompareScreen>
      {[...variants, 'long' as const].map((name) => (
        <Button key={name} variant="outline" buttonText={name} onPress={() => setOpen(name)} />
      ))}
      {variants.map((variant) => (
        <BottomSheet
          key={variant}
          variant={variant}
          open={open === variant}
          onOpenChange={close}
          title={variant === 'expandable' ? undefined : 'Title Text'}
          footer={
            variant !== 'expandable' && (
              <BottomSheetFooter>
                <Button variant="outline" buttonText="Cancel" onPress={close} />
                <Button buttonText="Submit" onPress={close} />
              </BottomSheetFooter>
            )
          }
        >
          <Field label="Name" description="The sheet moves above the keyboard.">
            <Input placeholder="Type here" />
          </Field>
        </BottomSheet>
      ))}
      <BottomSheet open={open === 'long'} onOpenChange={close} title="Long content">
        {Array.from({ length: 40 }, (_, i) => (
          <Text key={i}>Row {i + 1}</Text>
        ))}
      </BottomSheet>
    </CompareScreen>
  );
}
