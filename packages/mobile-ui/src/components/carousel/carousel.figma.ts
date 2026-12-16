// url=https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=241-1368
// source=packages/mobile-ui/src/components/carousel/carousel.tsx
// component=Carousel
import figma from 'figma';

const layer = figma.selectedInstance;
const vertical = layer.getEnum('Orientation', { Vertical: ' orientation="vertical"' }) ?? '';
const items = layer.getEnum('Breakpoint', { lg: ' itemsPerView={3}', md: ' itemsPerView={2}' }) ?? '';

export default {
  id: 'carousel',
  example: figma.code`<Carousel${vertical}${items}>
  {photos.map((photo) => (
    <CarouselItem key={photo.id}>
      <Image source={photo} className="aspect-square" />
    </CarouselItem>
  ))}
</Carousel>`,
  imports: ["import { Carousel, CarouselItem } from '@vacuumlabs/mobile-ui';"],
  metadata: { nestable: true },
};
