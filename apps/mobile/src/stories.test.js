/* global __dirname, beforeEach, jest, test */
import { render } from '@testing-library/react-native';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

import { MobileUIProvider } from '@vacuumlabs/mobile-ui';

const library = join(__dirname, '../../../packages/mobile-ui/src');
const files = readdirSync(library, { recursive: true }).filter((file) => file.endsWith('.stories.tsx'));

beforeEach(() => void jest.spyOn(console, 'warn').mockImplementation(() => {}));

test.each(files)('every story in %s can be drawn', async (file) => {
  const { default: meta, ...stories } = require(join(library, file));
  for (const { render: Story = meta.component, args } of Object.values(stories)) {
    const { unmount } = await render(<Story {...meta.args} {...args} />, { wrapper: MobileUIProvider });
    await unmount();
  }
});
