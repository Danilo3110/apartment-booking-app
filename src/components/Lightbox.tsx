import { useEffect, useRef, type KeyboardEvent, type TouchEvent } from 'react';
import { preload } from 'react-dom';
import Image, { getImageProps } from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { photoUrl } from '@/data/apartment';
import type { GalleryPhoto } from './GalleryGrid';

export type LightboxLabels = {
  close: string;
  prev: string;
  next: string;
};

type Props = {
  photos: GalleryPhoto[];
  index: number | null;
  labels: LightboxLabels;
  onChange: (index: number) => void;
  onClose: () => void;
};

const IMAGE_SIZES = '100vw';
// A horizontal swipe longer than this (in px) moves to the next or previous photo.
const SWIPE_DISTANCE = 50;

// Same props as the <Image> below, so the browser can reuse the preloaded file.
function preloadPhoto(id: string) {
  const { props } = getImageProps({ src: photoUrl(id), alt: '', fill: true, sizes: IMAGE_SIZES });
  preload(props.src, { as: 'image', imageSrcSet: props.srcSet, imageSizes: props.sizes });
}

/**
 * Fullscreen gallery built on the native <dialog>, so the browser handles closing on Esc,
 * keeping focus inside and returning it to the thumbnail after close.
 */
export default function Lightbox({ photos, index, labels, onChange, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);
  const isOpen = index !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const photo = isOpen ? photos[index] : null;
  const counter = isOpen ? `${index + 1} / ${photos.length}` : '';
  const go = (step: number) => {
    if (isOpen) onChange((index + step + photos.length) % photos.length);
  };

  // Arrow buttons should feel instant, so the neighbouring photos load in the background.
  if (isOpen) {
    preloadPhoto(photos[(index + 1) % photos.length].id);
    preloadPhoto(photos[(index - 1 + photos.length) % photos.length].id);
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'ArrowRight') go(1);
    if (event.key === 'ArrowLeft') go(-1);
  }

  function handleTouchStart(event: TouchEvent) {
    touchStartX.current = event.touches[0].clientX;
  }

  function handleTouchEnd(event: TouchEvent) {
    if (touchStartX.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(distance) > SWIPE_DISTANCE) go(distance < 0 ? 1 : -1);
  }

  const buttonClass =
    'grid size-11.5 cursor-pointer place-items-center rounded-full bg-white/12 text-white transition-colors hover:bg-white/24';

  return (
    <dialog
      ref={dialogRef}
      aria-label={photo?.name}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      className="m-0 size-full max-h-none max-w-none overflow-hidden bg-transparent p-0 text-white backdrop:bg-[rgb(12_18_15/0.94)]"
    >
      {photo && (
        <div className="relative grid h-full grid-rows-[auto_1fr] p-4 md:px-22 md:pt-5 md:pb-10">
          <div className="flex items-center justify-between gap-4 pb-4">
            <p className="font-semibold">
              {photo.name}
              <span className="ml-3 font-medium text-white/60 tabular-nums">{counter}</span>
            </p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={labels.close}
              className={buttonClass}
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          <figure
            className="relative m-0 min-h-0"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <Image
              key={photo.id}
              src={photoUrl(photo.id)}
              alt={photo.name}
              fill
              sizes={IMAGE_SIZES}
              className="object-contain"
            />
          </figure>

          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={labels.prev}
            className={`absolute top-1/2 left-4 -translate-y-1/2 ${buttonClass}`}
          >
            <ChevronLeft size={26} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={labels.next}
            className={`absolute top-1/2 right-4 -translate-y-1/2 ${buttonClass}`}
          >
            <ChevronRight size={26} aria-hidden="true" />
          </button>
        </div>
      )}
    </dialog>
  );
}
