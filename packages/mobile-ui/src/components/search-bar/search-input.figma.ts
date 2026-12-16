// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=20964-10806
// source=packages/mobile-ui/src/components/search-bar/search-input.tsx
// component=SearchInput
import figma from 'figma';

const layer = figma.selectedInstance;
const disabled = layer.getEnum('State', { Disabled: ' disabled' }) ?? '';

export default {
  id: 'search-input',
  example: figma.code`<SearchInput placeholder="${layer.getString('Placeholder:')}"${disabled} value={query} onChangeText={setQuery} />`,
  imports: ["import { SearchInput } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
