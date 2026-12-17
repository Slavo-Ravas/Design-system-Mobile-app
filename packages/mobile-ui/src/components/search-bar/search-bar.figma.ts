// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=20964-9862
// source=packages/mobile-ui/src/components/search-bar/search-bar.tsx
// component=SearchBar
import figma from 'figma';

const layer = figma.selectedInstance;
const action = layer.getEnum('Variant', {
  'action-link': layer.getBoolean('Action link') && ` actionText="${layer.getString('Action link:')}"`,
  'back-button': ' onBackPress={goBack}',
});

export default {
  id: 'search-bar',
  example: figma.code`<SearchBar placeholder="Search" value={query} onChangeText={setQuery}${action || ''} />`,
  imports: ["import { SearchBar } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
