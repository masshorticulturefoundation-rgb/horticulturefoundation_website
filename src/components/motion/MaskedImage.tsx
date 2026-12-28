import { useState } from 'react';
import { m, useReducedMotion } from 'motion/react';
import { Sprout } from 'lucide-react';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '@/lib/motion';
import {
  buildCloudinarySrcSet,
  optimizeCloudinaryUrl,
} from '@/utils/cloudinary-url';
import { cn } from '@/utils/cn';

interface MaskedImageProps {
  src?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
  priority?: boolean;
  fallbackLabel?: string;
  delay?: number;
  width?: number;
  sizes?: string;
}

export function MaskedImage({
  src,
  alt,
  className,
  imgClassName,
  aspectClassName = 'aspect-[4/3]',
  priority = false,
  fallbackLabel,
  delay = 0,
  width = 1200,
  sizes = '(min-width: 1024px) 50vw, 100vw',
}: MaskedImageProps) {
  const [hasError, setHasError] = useState(false);
  const reduce = useReducedMotion();
  const showFallback = !src || src.trim().length === 0 || hasError;
  const optimizedSrc = src ? optimizeCloudinaryUrl(src, { width }) : '';
  const srcSet = src
    ? buildCloudinarySrcSet(src, [480, 768, 1200, 1600])
    : undefined;

  return (
    <m.div
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: 0.65,
        delay,
        ease: EASE_EDITORIAL,
      }}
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
    </m.div>
  );
}
