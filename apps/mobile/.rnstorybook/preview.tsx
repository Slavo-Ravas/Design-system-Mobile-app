import '../src/global.css';

import type { Preview } from '@storybook/react-native';
import { fonts, MobileUIProvider } from '@vacuumlabs/mobile-ui';
import { useFonts } from 'expo-font';
import type { ReactNode } from 'react';

function WithFonts({ children }: { children: ReactNode }) {
  const [loaded] = useFonts(fonts);
  return loaded ? children : null;
}

const preview: Preview = {
  decorators: [
    (Story) => (
      <WithFonts>
        <MobileUIProvider>
          <Story />
        </MobileUIProvider>
      </WithFonts>
    ),
  ],
};

export default preview;
