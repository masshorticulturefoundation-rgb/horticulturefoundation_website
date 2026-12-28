import { useCallback, useEffect, useState } from 'react';
import {
  fetchGalleryImages,
  GalleryServiceError,
} from '@/features/gallery/services/cloudinary-gallery';
import type { GalleryImage } from '@/types';

export type GalleryStatus = 'loading' | 'success' | 'empty' | 'error';

interface UseGalleryImagesResult {
  images: GalleryImage[];
  status: GalleryStatus;
  errorMessage: string | null;
  retry: () => void;
}

export function useGalleryImages(
  tag: string,
  categoryLabel: string,
): UseGalleryImagesResult {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [status, setStatus] = useState<GalleryStatus>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadCounter, setReloadCounter] = useState(0);

  const retry = useCallback(() => {
    setReloadCounter((count) => count + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let isActive = true;

    setStatus('loading');
    setErrorMessage(null);

    fetchGalleryImages(tag, categoryLabel, {
      bypassCache: reloadCounter > 0,
      signal: controller.signal,
    })
      .then((result) => {
        if (!isActive || controller.signal.aborted) return;
        setImages(result);
        setStatus(result.length === 0 ? 'empty' : 'success');
      })
      .catch((error: unknown) => {
        if (!isActive || controller.signal.aborted) return;
        const message =
          error instanceof GalleryServiceError
            ? error.message
            : 'Unable to load gallery images right now.';
        setImages([]);
        setErrorMessage(message);
        setStatus('error');
      });

    return () => {
      isActive = false;
      controller.abort();
    };
  }, [tag, categoryLabel, reloadCounter]);

  return { images, status, errorMessage, retry };
}
