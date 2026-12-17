// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=20964-9890
// source=packages/mobile-ui/src/components/search-bar/search-bar.tsx
// component=SearchTopBar
import figma from 'figma';

const layer = figma.selectedInstance;
const scroll = layer.getEnum('Scroll', { true: ' scroll' }) ?? '';

export default {
  id: 'search-top-bar',
  example: figma.code`<SearchTopBar placeholder="Search" value={query} onChangeText={setQuery} onBackPress={goBack}${scroll} />`,
  imports: ["import { SearchTopBar } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
