// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=208-1701
// source=packages/mobile-ui/src/components/pagination/pagination.tsx
// component=Pagination
import figma from 'figma';

export default {
  id: 'pagination',
  example: figma.code`<Pagination page={page} pageCount={10} onPageChange={setPage} />`,
  imports: ["import { Pagination } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
