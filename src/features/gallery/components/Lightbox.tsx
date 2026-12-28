import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { m, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { cloudinaryConfig } from '@/config/cloudinary';
import { buildCloudinaryDeliveryUrl } from '@/features/gallery/services/cloudinary-gallery';
import { EASE_EDITORIAL } from '@/lib/motion';
import type { GalleryImage } from '@/types';

interface LightboxProps {
  images: GalleryImage[];
  activeIndex: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

const thumb = (image: GalleryImage) =>
  cloudinaryConfig.cloudName
    ? buildCloudinaryDeliveryUrl(cloudinaryConfig.cloudName, image.publicId, { width: 160, crop: 'fill' })
    : image.secureUrl;

const control =
  'inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-all duration-300 hover:scale-110 hover:bg-white hover:text-charcoal focus-visible:outline-2 focus-visible:outline-white';

export function Lightbox({ images, activeIndex, onClose, onNavigate }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const thumbRef = useRef<HTMLButtonElement>(null);
  const swipeStart = useRef<number | null>(null);
  const [direction, setDirection] = useState(0);
  const reduce = useReducedMotion();
  const image = images.at(activeIndex);
  const total = images.length;

  const go = (index: number, dir: number) => {
    if (total < 2) return;
    setDirection(dir);
    onNavigate((index + total) % total);
  };

  // On open: lock page scroll and focus Close. On close: restore both.
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      else if (event.key === 'ArrowRight') go(activeIndex + 1, 1);
      else if (event.key === 'ArrowLeft') go(activeIndex - 1, -1);
      else if (event.key === 'Tab') {
        // Keep keyboard focus inside the viewer
        const buttons = [...(dialogRef.current?.querySelectorAll('button') ?? [])];
        const first = buttons[0];
        const last = buttons.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  });

  useEffect(() => {
    thumbRef.current?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
    // Preload neighbours so the next photo appears quickly
    [1, -1].forEach((step) => {
      const neighbour = images[(activeIndex + step + total) % total];
      if (neighbour) new Image().src = neighbour.secureUrl;
    });
  }, [activeIndex, images, total, reduce]);

  const swipeEnd = (event: PointerEvent) => {
    if (swipeStart.current === null) return;
    const delta = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(delta) > 50) go(activeIndex + (delta < 0 ? 1 : -1), delta < 0 ? 1 : -1);
  };

  if (!image) return null;

  return createPortal(
    <m.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Image preview"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[100] flex h-dvh flex-col bg-charcoal/95 text-white backdrop-blur-md"
    >
      <div className="flex items-center justify-between p-3 sm:p-5">
        <p className="rounded-full bg-white/10 px-4 py-2 text-xs">
          {image.category} • {activeIndex + 1} / {total}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close image preview" className={control}>
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 touch-pan-y items-center justify-center px-3 sm:px-20"
        onPointerDown={(e) => (swipeStart.current = e.clientX)}
        onPointerUp={swipeEnd}
        onPointerCancel={() => (swipeStart.current = null)}
      >
        <m.img
          key={image.id}
          src={image.secureUrl}
          alt={image.alt}
          draggable={false}
          initial={reduce ? false : { opacity: 0, x: direction * 80, scale: 0.94 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
          className="max-h-full max-w-full rounded-2xl object-contain shadow-2xl select-none"
        />
        {total > 1 && (
          <>
            <button type="button" onClick={() => go(activeIndex - 1, -1)} aria-label="Previous image" className={`${control} !absolute left-4 hidden sm:inline-flex`}>
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(activeIndex + 1, 1)} aria-label="Next image" className={`${control} !absolute right-4 hidden sm:inline-flex`}>
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {image.caption && <p className="px-4 pt-3 text-center text-sm">{image.caption}</p>}

      {total > 1 && (
        <div className="flex gap-2 overflow-x-auto p-3 [scrollbar-width:none] sm:p-4">
          {images.map((item, index) => (
            <button
              key={item.id}
              ref={index === activeIndex ? thumbRef : undefined}
              type="button"
              onClick={() => go(index, index > activeIndex ? 1 : -1)}
              aria-label={`Show image ${String(index + 1)}`}
              aria-current={index === activeIndex}
              className={`h-14 w-14 shrink-0 cursor-pointer overflow-hidden rounded-lg transition-all duration-300 first:ml-auto last:mr-auto sm:h-16 sm:w-16 ${
                index === activeIndex ? 'scale-105 ring-2 ring-white' : 'opacity-45 hover:opacity-100'
              }`}
            >
              <img src={thumb(item)} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </m.div>,
    document.body,
  );
}