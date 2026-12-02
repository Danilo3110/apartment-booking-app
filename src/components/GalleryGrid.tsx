'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Images } from 'lucide-react';
import { VISIBLE_PHOTOS, photoUrl } from '@/data/apartment';
import Lightbox, { type LightboxLabels } from './Lightbox';

export type GalleryPhoto = {
  id: string;
  name: string;
  openLabel: string;
};

type Props = {
  photos: GalleryPhoto[];
  moreLabel: string;
  lightboxLabels: LightboxLabels;
};

// The first photo is large (2×2), the other four sit next to it.
export default function GalleryGrid({ photos, moreLabel, lightboxLabels }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const hiddenCount = photos.length - VISIBLE_PHOTOS;

  return (
    <>
      <ul className="mt-section-head grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[200px] lg:auto-rows-[230px] lg:grid-cols-4">
        {photos.slice(0, VISIBLE_PHOTOS).map((photo, index) => {
          const showMore = index === VISIBLE_PHOTOS - 1 && hiddenCount > 0;

          return (
            <li
              key={photo.id}
              className="relative overflow-hidden rounded-xl bg-line first:col-span-2 first:row-span-2"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={photo.openLabel}
                className="group relative block size-full cursor-zoom-in focus-visible:-outline-offset-3"
              >
                <Image
                  src={photoUrl(photo.id)}
                  alt=""
                  fill
                  sizes={
                    index === 0
                      ? '(min-width: 1024px) 50vw, 100vw'
                      : '(min-width: 1024px) 25vw, 50vw'
                  }
                  className="object-cover transition-transform duration-500 group-hover:scale-105 group-focus-visible:scale-105"
                />
                {showMore ? (
                  <span className="absolute inset-0 flex items-center justify-center gap-2 bg-[rgb(20_30_25/0.55)] text-[1.05rem] font-bold text-white">
                    <Images size={20} aria-hidden="true" />
                    {moreLabel}
                  </span>
                ) : (
                  <span className="absolute bottom-3 left-3 rounded-full bg-[rgb(20_30_25/0.62)] px-2.5 py-1 text-[0.8rem] font-semibold text-white backdrop-blur-sm">
                    {photo.name}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      <Lightbox
        photos={photos}
        index={openIndex}
        labels={lightboxLabels}
        onChange={setOpenIndex}
        onClose={() => setOpenIndex(null)}
      />
    </>
  );
}
