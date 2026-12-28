import { useState } from 'react';
import { ArrowRight, Images } from 'lucide-react';
import { homeContent } from '@/data/home/home-content';
import { cloudinaryConfig } from '@/config/cloudinary';
import { Container } from '@/components/layout/Container';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { Button } from '@/components/ui/Button';
import { useGalleryImages } from '@/features/gallery/hooks/useGalleryImages';
import { buildCloudinaryDeliveryUrl } from '@/features/gallery/services/cloudinary-gallery';
import { Lightbox } from '@/features/gallery/components/Lightbox';
import type { GalleryImage } from '@/types';
import { cn } from '@/utils/cn';

const editorialSizes = [
  'w-64 sm:w-80 aspect-[4/3]',
  'w-52 sm:w-64 aspect-[3/4]',
  'w-72 sm:w-96 aspect-[16/10]',
  'w-56 sm:w-72 aspect-[4/5]',
] as const;

function FilmstripCard({
  image,
  sizeClass,
  onOpen,
}: {
  image: GalleryImage;
  sizeClass: string;
  onOpen: () => void;
}) {
  const [failed, setFailed] = useState(false);
  const thumbUrl = cloudinaryConfig.cloudName
    ? buildCloudinaryDeliveryUrl(cloudinaryConfig.cloudName, image.publicId, {
        width: 520,
        crop: 'fill',
      })
    : image.secureUrl;

  if (failed) return null;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View ${image.caption ?? image.alt}`}
      className={cn(
        'group/card relative shrink-0 overflow-hidden rounded-2xl bg-light-green/25 shadow-sm ring-1 ring-natural-beige/60 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
        'hover:z-20 hover:scale-[1.07] hover:shadow-2xl hover:ring-forest-green/35',
        'group-hover/row:opacity-75 hover:!opacity-100',
        'focus-visible:z-20 focus-visible:scale-[1.05] focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:!opacity-100',
        sizeClass,
      )}
    >
      <img
        src={thumbUrl}
        alt={image.alt}
        loading="lazy"
        decoding="async"
        onError={() => {
          setFailed(true);
        }}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-105"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark-green/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
      />
      <span className="pointer-events-none absolute right-3 bottom-3 left-3 flex items-center justify-between text-left text-xs font-medium text-white opacity-0 transition-all duration-300 translate-y-1 group-hover/card:translate-y-0 group-hover/card:opacity-100">
        <span className="truncate">{image.caption ?? image.category}</span>
      </span>
    </button>
  );
}

function MarqueeRow({
  items,
  reverse = false,
  offset = 0,
  onSelect,
}: {
  items: GalleryImage[];
  reverse?: boolean;
  offset?: number;
  onSelect: (index: number) => void;
}) {
  // Duplicate once so the -50% CSS translate loops seamlessly
  const loopItems = [...items, ...items];

  return (
    <div className="group/row flex overflow-hidden py-5">
      <div
        className={cn(
          'flex w-max items-center gap-5 pr-5 sm:gap-6 sm:pr-6',
          reverse ? 'animate-gallery-track-reverse' : 'animate-gallery-track',
          'group-hover/row:[animation-play-state:paused]',
        )}
      >
        {loopItems.map((image, idx) => {
          const originalIndex = (idx % items.length) + offset;
          const sizeClass =
            editorialSizes[(idx + (reverse ? 2 : 0)) % editorialSizes.length];
          return (
            <FilmstripCard
              key={`${image.id}-${reverse ? 'r' : 'f'}-${String(idx)}`}
              image={image}
              sizeClass={sizeClass}
              onOpen={() => {
                onSelect(originalIndex);
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

export function GalleryPreviewSection() {
  const { galleryPreview } = homeContent;
  const { images, status } = useGalleryImages('all', 'Gallery');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const previewImages = images.slice(0, 12);
  const splitRows = previewImages.length >= 6;
  const midpoint = Math.ceil(previewImages.length / 2);
  const firstRow = splitRows ? previewImages.slice(0, midpoint) : previewImages;
  const secondRow = splitRows ? previewImages.slice(midpoint) : [];

  return (
    <section
      id="home-gallery"
      className="scroll-mt-20 overflow-hidden bg-warm-ivory py-16 sm:py-24"
    >
      <Container>
        <MotionReveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-serif text-base text-leaf-green italic">
              {galleryPreview.eyebrow}
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-forest-green sm:text-4xl lg:text-5xl">
              {galleryPreview.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/80 sm:text-base">
              {galleryPreview.description}
            </p>
          </div>

          <Button
            as="link"
            to={galleryPreview.ctaTo}
            variant="primary"
            size="md"
            className="shrink-0"
          >
            {galleryPreview.ctaLabel}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Button>
        </MotionReveal>
      </Container>

      {/* Editorial Horizontal Filmstrip Showcase */}
      <div className="relative mt-10 sm:mt-12">
        {status === 'loading' && (
          <div
            role="status"
            aria-label="Loading gallery preview"
            className="flex items-center gap-5 overflow-hidden px-6 py-4"
          >
            {editorialSizes.map((sizeClass, idx) => (
              <div
                key={`skel-${String(idx)}`}
                className={cn(
                  'shrink-0 animate-pulse rounded-2xl bg-natural-beige/40',
                  sizeClass,
                )}
              />
            ))}
          </div>
        )}

        {status === 'success' && previewImages.length > 0 && (
          <>
            {/* Soft edge fade masks for a seamless magazine feel */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-30 w-10 bg-gradient-to-r from-warm-ivory to-transparent sm:w-24"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-30 w-10 bg-gradient-to-l from-warm-ivory to-transparent sm:w-24"
            />

            <div className="-space-y-2">
              <MarqueeRow
                items={firstRow}
                onSelect={(index) => {
                  setLightboxIndex(index);
                }}
              />
              {secondRow.length > 0 && (
                <MarqueeRow
                  items={secondRow}
                  reverse
                  offset={midpoint}
                  onSelect={(index) => {
                    setLightboxIndex(index);
                  }}
                />
              )}
            </div>
          </>
        )}

        {(status === 'empty' || status === 'error') && (
          <Container>
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-natural-beige bg-white/70 px-6 py-12 text-center">
              <span
                className="flex h-12 w-12 items-center justify-center rounded-full bg-light-green/60 text-forest-green"
                aria-hidden="true"
              >
                <Images className="h-6 w-6" />
              </span>
              <p className="mt-4 max-w-md text-sm text-charcoal/80">
                Explore field photographs and community moments in our full
                gallery.
              </p>
            </div>
          </Container>
        )}
      </div>

      {lightboxIndex !== null && previewImages.length > 0 && (
        <Lightbox
          images={previewImages}
          activeIndex={lightboxIndex}
          onClose={() => {
            setLightboxIndex(null);
          }}
          onNavigate={(nextIndex) => {
            setLightboxIndex(nextIndex);
          }}
        />
      )}
    </section>
  );
}
