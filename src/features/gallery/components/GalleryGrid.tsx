import { useEffect, useRef, useState } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Sprout } from 'lucide-react';
import { cloudinaryConfig } from '@/config/cloudinary';
import { buildCloudinaryDeliveryUrl } from '@/features/gallery/services/cloudinary-gallery';
import { EASE_EDITORIAL } from '@/lib/motion';
import type { GalleryImage } from '@/types';

interface GalleryGridProps {
  images: GalleryImage[];
  onSelectImage: (index: number) => void;
}

/* 2 columns on phones and tablets, 3 on desktop */
function useColumnCount() {
  const query = '(min-width: 1024px)';
  const [wide, setWide] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setWide(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return wide ? 3 : 2;
}

function GalleryTile({ image, onSelect }: { image: GalleryImage; onSelect: () => void }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const reduce = useReducedMotion();
  const cloudName = cloudinaryConfig.cloudName;

  const url = (width: number) =>
    cloudName
      ? buildCloudinaryDeliveryUrl(cloudName, image.publicId, { width, crop: 'fill' })
      : image.secureUrl;

  if (failed) {
    return (
      <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-2xl bg-white text-forest-green/70">
        <Sprout className="h-7 w-7" aria-hidden="true" />
        <span className="mt-2 text-xs">Image unavailable</span>
      </div>
    );
  }

  return (
    <m.div
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
    >
      <m.div
        variants={{
          hidden: { opacity: 0, y: 28 },
          show: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
      >
        <button
          type="button"
          onClick={onSelect}
          aria-label={`View ${image.caption ?? image.alt}`}
          className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-[1.25rem] bg-light-green/25 text-left focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 ${
            loaded ? '' : 'aspect-[4/3] animate-pulse'
          }`}
        >
          <img
            src={url(600)}
            srcSet={cloudName ? [400, 600, 900].map((w) => `${url(w)} ${String(w)}w`).join(', ') : undefined}
            sizes="(min-width: 1024px) 33vw, 50vw"
            alt={image.alt}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className="block h-auto w-full transition-transform duration-[900ms] ease-out group-hover:scale-110 motion-reduce:transition-none"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-70"
          />
          <span
            aria-hidden="true"
            className="absolute top-3 right-3 flex h-10 w-10 scale-50 items-center justify-center rounded-full bg-white text-dark-green opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100"
          >
            <ArrowUpRight className="h-5 w-5" />
          </span>
          {image.caption && (
            <span className="absolute inset-x-0 bottom-0 translate-y-3 p-3 text-xs font-medium text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:p-4 sm:text-sm [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100">
              {image.caption}
            </span>
          )}
        </button>
      </m.div>
    </m.div>
  );
}

export function GalleryGrid({ images, onSelectImage }: GalleryGridProps) {
  const ref = useRef<HTMLDivElement>(null);
  const count = useColumnCount();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], [70, -50]);

  return (
    <div ref={ref} className="flex items-start gap-3 sm:gap-5">
      {Array.from({ length: count }, (_, column) => (
        <m.div
          key={column}
          style={{ y: !reduce && count === 3 && column === 1 ? drift : 0 }}
          className={`flex min-w-0 flex-1 flex-col gap-3 sm:gap-5 ${column === 1 ? 'pt-8 lg:pt-0' : ''}`}
        >
          {/* Photos are dealt left to right, so the viewing order stays the same */}
          {images.map((image, index) =>
            index % count === column ? (
              <GalleryTile key={image.id} image={image} onSelect={() => onSelectImage(index)} />
            ) : null,
          )}
        </m.div>
      ))}
    </div>
  );
}