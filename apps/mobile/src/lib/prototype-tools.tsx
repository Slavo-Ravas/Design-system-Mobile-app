import { BottomSheet, Button, Item, ItemGroup, Text, ToggleGroup } from '@vacuumlabs/mobile-ui';
import { type Href, router, useGlobalSearchParams, usePathname } from 'expo-router';
import { LayoutGrid, Layers } from 'lucide-react-native';
import { useState } from 'react';
import { View } from 'react-native';

import { isClientPreview } from './audience';

/** One row of a prototype's All states list: what it shows and how it comes up in real use. */
export type PrototypeState = { title: string; description: string; href: Href };

type PrototypeToolsProps = {
  /** The prototype's folder, e.g. `orb-142-trip-report`. */
  name: string;
  /** Every screen, variant and state (`features/<name>/states.ts`). */
  states: PrototypeState[];
  /** Screens (paths without search, e.g. `/orb-142-trip-report/list`) that have variants a, b and c. Phase 4 only. */
  variantScreens?: string[];
};

/**
 * The prototype's own control, drawn above its screens by the prototype's `_layout.tsx`: one small, half transparent
 * button at the right edge, half way down, that opens a sheet with the variant switch (on screens with variants) and
 * every state. In a client's build the button only leads back to the list of prototypes. Not part of the design; it stays out of the way of top bars, bottom buttons and floating buttons.
 */
export function PrototypeTools({ name, states, variantScreens = [] }: PrototypeToolsProps) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const { variant } = useGlobalSearchParams<{ variant?: string }>();
  if (isClientPreview) {
    return (
      <View pointerEvents="box-none" className="absolute opacity-60" style={{ right: 4, top: '50%' }} needsOffscreenAlphaCompositing>
        <Button version="icon" size="small" variant="secondary" leftIcon={LayoutGrid} accessibilityLabel="All prototypes" onPress={() => router.dismissTo('/prototypes')} />
      </View>
    );
  }
  if (path === `/${name}/states`) return null;
  const hasVariants = variantScreens.includes(path);
  const go = (href: Href) => {
    // A sheet stays open over the next screen, so it closes first.
    setOpen(false);
    router.push(href);
  };
  return (
    <>
      <View pointerEvents="box-none" className="absolute opacity-60" style={{ right: 4, top: '50%' }} needsOffscreenAlphaCompositing>
        <Button version="icon" size="small" variant="secondary" leftIcon={Layers} accessibilityLabel="Prototype: variants and states" onPress={() => setOpen(true)} />
      </View>
      <BottomSheet open={open} onOpenChange={setOpen} title="Prototype" variant="expandable" className="gap-6">
        {hasVariants && (
          <View className="gap-3">
            <Text variant="large" role="heading">
              Variant
            </Text>
            <ToggleGroup
              width="fill"
              accessibilityLabel="Variant"
              value={variant ?? 'a'}
              onValueChange={(value) => value && router.setParams({ variant: value })}
              options={['a', 'b', 'c'].map((value) => ({ value, toggleText: value.toUpperCase(), accessibilityLabel: `Variant ${value.toUpperCase()}` }))}
            />
          </View>
        )}
        <View className="gap-3">
          <Text variant="large" role="heading">
            All states
          </Text>
          <ItemGroup>
            {states.map((state) => (
              <Item key={state.title} title={state.title} description={state.description} onPress={() => go(state.href)} />
            ))}
          </ItemGroup>
        </View>
      </BottomSheet>
    </>
  );
}
