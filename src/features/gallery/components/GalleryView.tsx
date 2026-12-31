import { useState } from 'react';
import { AlertCircle, Images, RefreshCw } from 'lucide-react';
import { useGalleryImages } from '@/features/gallery/hooks/useGalleryImages';
import { GalleryGrid } from '@/features/gallery/components/GalleryGrid';
import { Lightbox } from '@/features/gallery/components/Lightbox';
import { Button } from '@/components/ui/Button';

interface GalleryViewProps {
  tag: string;
  categoryLabel: string;
}

export function GalleryView({ tag, categoryLabel }: GalleryViewProps) {
  const { images, status, errorMessage, retry } = useGalleryImages(
    tag,
    categoryLabel,
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (status === 'loading') {
    return (
      <div
        role="status"
        aria-live="polite"
        aria-label="Loading gallery images"
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={`skeleton-${String(index)}`}
            className="aspect-[4/3] animate-pulse rounded-2xl bg-natural-beige/35"
          />
        ))}
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div
        role="alert"
        className="mx-auto max-w-lg rounded-2xl border border-natural-beige bg-white p-8 text-center shadow-xs"
      >
        <AlertCircle
          className="mx-auto h-10 w-10 text-forest-green"
          aria-hidden="true"
        />
        <h2 className="mt-4 font-serif text-xl font-semibold text-forest-green">
          Unable to Load Gallery
        </h2>
        <p className="mt-2 text-sm text-charcoal/80">
          {errorMessage ?? 'Unable to load gallery images right now.'}
        </p>
        <div className="mt-6">
          <Button onClick={retry} variant="primary" size="md">
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  if (status === 'empty') {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-dashed border-natural-beige bg-white p-10 text-center">
        <Images
          className="mx-auto h-10 w-10 text-leaf-green"
          aria-hidden="true"
        />
        <h2 className="mt-4 font-serif text-xl font-semibold text-forest-green">
          Photos Coming Soon
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
          Photographs highlighting {categoryLabel} activities will be shared
          here soon. Check back shortly to explore our latest moments.
        </p>
      </div>
    );
  }

  return (
    <>
      <GalleryGrid
        images={images}
        onSelectImage={(index) => {
          setLightboxIndex(index);
        }}
      />

      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          activeIndex={lightboxIndex}
          onClose={() => {
            setLightboxIndex(null);
          }}
          onNavigate={(nextIndex) => {
            setLightboxIndex(nextIndex);
          }}
        />
      )}
    </>
  );
}
