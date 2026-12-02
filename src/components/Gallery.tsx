import { PHOTOS, VISIBLE_PHOTOS } from '@/data/apartment';
import type { Dictionary } from '@/i18n/sr';
import GalleryGrid, { type GalleryPhoto } from './GalleryGrid';
import SectionHead from './SectionHead';

export default function Gallery({ dict }: { dict: Dictionary }) {
  const { gallery, photos } = dict;

  // Functions can't be passed to a Client Component, so the texts are built here.
  const items: GalleryPhoto[] = PHOTOS.map(({ id, name }) => ({
    id,
    name: photos[name],
    openLabel: gallery.open(photos[name]),
  }));

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="bg-paper-alt py-section">
      <div className="container">
        <SectionHead
          eyebrow={gallery.eyebrow}
          title={gallery.title}
          lead={gallery.lead}
          titleId="gallery-title"
        />
        <GalleryGrid
          photos={items}
          moreLabel={gallery.more(PHOTOS.length - VISIBLE_PHOTOS)}
          lightboxLabels={{ close: gallery.close, prev: gallery.prev, next: gallery.next }}
        />
      </div>
    </section>
  );
}
