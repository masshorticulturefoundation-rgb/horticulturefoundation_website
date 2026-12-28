import { useState } from 'react';
import { Sprout } from 'lucide-react';
import {
  buildCloudinarySrcSet,
  optimizeCloudinaryUrl,
} from '@/utils/cloudinary-url';
import { cn } from '@/utils/cn';

interface OptimizedImageProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  aspectClassName?: string;
  fallbackLabel?: string;
  width?: number;
  sizes?: string;
}

/**
 * Renders an image with stable aspect-ratio framing, lazy loading for
 * below-the-fold assets, device/network-aware Cloudinary delivery, and a clean
 * botanical placeholder when the asset URL is not yet configured or fails to load.
 */
export function OptimizedImage({
  src,
  alt,
  className,
  imgClassName,
  priority = false,
  aspectClassName = 'aspect-[4/3]',
  fallbackLabel,
  width = 960,
  sizes = '(min-width: 1024px) 50vw, 100vw',
}: OptimizedImageProps) {
  const [hasError, setHasError] = useState(false);
  const showFallback = !src || src.trim().length === 0 || hasError;
  const optimizedSrc = src ? optimizeCloudinaryUrl(src, { width }) : '';
  const srcSet = src
    ? buildCloudinarySrcSet(src, [480, 768, 960, 1280])
    : undefined;

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-light-green/35',
        aspectClassName,
        className,
      )}
    >
      {showFallback ? (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-forest-green/10 via-light-green/30 to-natural-beige/30 p-4 text-center text-forest-green/70"
          role={alt ? 'img' : undefined}
          aria-label={alt || undefined}
          aria-hidden={alt ? undefined : true}
        >
          <Sprout className="h-8 w-8 stroke-[1.5]" aria-hidden="true" />
          {fallbackLabel && (
            <span className="text-xs font-medium tracking-wide">
              {fallbackLabel}
            </span>
          )}
        </div>
      ) : (
        <img
          src={optimizedSrc}
          srcSet={srcSet}
          sizes={srcSet ? sizes : undefined}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => {
            setHasError(true);
          }}
          className={cn('h-full w-full object-cover', imgClassName)}
        />
      )}
    </div>
  );
}
