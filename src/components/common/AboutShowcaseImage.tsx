import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Building2, Expand, MapPin, ShieldCheck, Sprout, X } from 'lucide-react';
import { organization } from '@/data/site/organization';
import { organizationLocation } from '@/config/location';
import {
  buildCloudinarySrcSet,
  optimizeCloudinaryUrl,
} from '@/utils/cloudinary-url';
import { cn } from '@/utils/cn';

interface AboutShowcaseImageProps {
  src: string;
  alt: string;
  badgeLabel?: string;
  className?: string;
  overlayPosition?: 'bottom' | 'top';
}

/**
 * Full-bleed, borderless editorial showcase photograph.
 * Renders edge-to-edge at its natural aspect ratio so the entire organisation
 * photograph stays clearly visible without zooming or cropping. Reveals
 * verified details on hover/focus (and cleanly on touch screens) and
 * opens a full-screen lightbox on click.
 */
export function AboutShowcaseImage({
  src,
  alt,
  badgeLabel,
  className,
  overlayPosition = 'bottom',
}: AboutShowcaseImageProps) {
  const isTop = overlayPosition === 'top';
  const [isOpen, setIsOpen] = useState(false);
  const [hasError, setHasError] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const optimizedSrc = src ? optimizeCloudinaryUrl(src, { width: 1600 }) : '';
  const srcSet = src
    ? buildCloudinarySrcSet(src, [640, 1024, 1440, 1920])
    : undefined;
  const fullSrc = src ? optimizeCloudinaryUrl(src, { width: 1920 }) : '';
  const showFallback = !src.trim() || hasError;

  const shortLocation = 'Thirupalur, Alathur, Palakkad, Kerala';
  const officeLabel = 'Registered Co-operative Office';
  const hasRegNumber = Boolean(organization.registrationNumber?.trim());

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  return (
    <>
      <div className={cn('w-full', className)}>
        {/* Mobile / Small-Screen Details Strip (placed above image when overlayPosition="top") */}
        {!showFallback && isTop && (
          <div className="flex items-center justify-between gap-3 bg-dark-green px-4 py-3.5 text-white sm:hidden">
            <div className="min-w-0">
              <p className="truncate font-serif text-sm font-semibold text-white">
                {organization.name}
              </p>
              <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-light-green">
                <Building2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                {officeLabel}
              </p>
              {hasRegNumber && organization.registrationNumber ? (
                <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-light-green">
                  <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
                  {organization.registrationNumber}
                </p>
              ) : (
                <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-warm-ivory/75">
                  <MapPin className="h-3 w-3 shrink-0 text-light-green" aria-hidden="true" />
                  {shortLocation}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                setIsOpen(true);
              }}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-light-green px-3.5 py-1.5 text-[11px] font-semibold text-dark-green"
            >
              <Expand className="h-3 w-3" aria-hidden="true" />
              View
            </button>
          </div>
        )}

        {showFallback ? (
          <div className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-2 bg-dark-green/90 p-6 text-center text-light-green">
            <Sprout className="h-10 w-10 stroke-[1.5]" aria-hidden="true" />
            <p className="font-serif text-lg font-semibold text-white">
              {organization.name}
            </p>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => {
              setIsOpen(true);
            }}
            aria-label={`View full photograph of ${organization.name}`}
            className="group relative block w-full cursor-zoom-in overflow-hidden bg-dark-green text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-green"
          >
            {/* Full-bleed natural aspect ratio: zero border, zero cropping, zero zoom */}
            <img
              src={optimizedSrc}
              srcSet={srcSet}
              sizes="100vw"
              alt={alt}
              loading="lazy"
              decoding="async"
              onError={() => {
                setHasError(true);
              }}
              className="block h-auto w-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.012]"
            />

            {/* Optional top-left pill badge (hidden when overlayPosition="top" to avoid overlap) */}
            {badgeLabel && !isTop && (
              <span className="pointer-events-none absolute top-3 left-3 inline-flex max-w-[calc(100%-4.5rem)] items-center gap-1.5 rounded-full bg-dark-green/70 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-md sm:top-6 sm:left-6 sm:px-4 sm:text-xs">
                <Sprout className="h-3.5 w-3.5 shrink-0 text-light-green" aria-hidden="true" />
                <span className="truncate">{badgeLabel}</span>
              </span>
            )}

            {/* Minimal expand cue in corner */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-dark-green/70 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-dark-green sm:top-6 sm:right-6 sm:h-11 sm:w-11"
            >
              <Expand className="h-4 w-4" />
            </span>

            {/* Desktop Hover / Focus Editorial Overlay */}
            <div
              className={cn(
                'pointer-events-none absolute inset-0 hidden flex-col px-6 py-8 text-white opacity-0 transition-opacity duration-400 sm:flex sm:px-10 sm:py-10 lg:px-14 lg:py-12',
                isTop
                  ? 'justify-start bg-gradient-to-b from-dark-green/92 via-dark-green/45 to-transparent pr-20 sm:pr-24 lg:pr-28'
                  : 'justify-end bg-gradient-to-t from-dark-green/92 via-dark-green/35 to-transparent',
                'group-hover:opacity-100 group-focus-visible:opacity-100',
              )}
            >
              <div
                className={cn(
                  'flex flex-wrap justify-between gap-6 transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0',
                  isTop ? 'items-start -translate-y-2' : 'items-end translate-y-3',
                )}
              >
                <div className="max-w-2xl">
                  <p className="text-[11px] font-semibold tracking-[0.24em] text-light-green uppercase">
                    {organization.tagline}
                  </p>
                  <h3 className="mt-1.5 font-serif text-3xl leading-tight font-semibold text-white lg:text-4xl">
                    {organization.name}
                  </h3>
                  <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1.5 text-sm text-warm-ivory/90">
                    <span className="inline-flex items-center gap-1.5 font-medium text-light-green">
                      <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {officeLabel}
                    </span>
                    {hasRegNumber && organization.registrationNumber && (
                      <span className="inline-flex items-center gap-1.5 font-medium text-light-green">
                        <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {organization.registrationNumber}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 shrink-0 text-light-green" aria-hidden="true" />
                      {shortLocation}
                    </span>
                  </div>
                </div>

                <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-medium tracking-wide text-white backdrop-blur-md">
                  <Expand className="h-3.5 w-3.5 text-light-green" aria-hidden="true" />
                  Click to view full image
                </span>
              </div>
            </div>
          </button>
        )}

        {/* Mobile / Small-Screen Clean Dark Strip (below image when overlayPosition="bottom") */}
        {!showFallback && !isTop && (
          <div className="flex items-center justify-between gap-3 bg-dark-green px-4 py-3.5 text-white sm:hidden">
            <div className="min-w-0">
              <p className="truncate font-serif text-sm font-semibold text-white">
                {organization.name}
              </p>
              <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-light-green">
                <Building2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                {officeLabel}
              </p>
              {hasRegNumber && organization.registrationNumber ? (
                <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-light-green">
                  <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
                  {organization.registrationNumber}
                </p>
              ) : (
                <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-warm-ivory/75">
                  <MapPin className="h-3 w-3 shrink-0 text-light-green" aria-hidden="true" />
                  {shortLocation}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                setIsOpen(true);
              }}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-light-green px-3.5 py-1.5 text-[11px] font-semibold text-dark-green"
            >
              <Expand className="h-3 w-3" aria-hidden="true" />
              View
            </button>
          </div>
        )}
      </div>

      {/* Full-Screen Lightbox Modal */}
      {isOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${organization.name} full photograph`}
            onClick={() => {
              setIsOpen(false);
            }}
            className="fixed inset-0 z-[100] flex h-dvh flex-col bg-charcoal/95 p-4 text-white backdrop-blur-md sm:p-6"
          >
            <div
              className="flex items-center justify-between gap-4 pb-3"
              onClick={(event) => {
                event.stopPropagation();
              }}
            >
              <div className="min-w-0">
                <p className="truncate font-serif text-base font-semibold text-white sm:text-xl">
                  {organization.name}
                </p>
                <p className="text-[11px] tracking-[0.16em] text-light-green uppercase">
                  {organization.tagline}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => {
                  setIsOpen(false);
                }}
                aria-label="Close full image preview"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white hover:text-charcoal focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex min-h-0 flex-1 items-center justify-center">
              <img
                src={fullSrc}
                alt={alt}
                onClick={(event) => {
                  event.stopPropagation();
                }}
                className="max-h-full max-w-full rounded-xl object-contain shadow-2xl"
              />
            </div>

            <div
              className="mx-auto mt-3 flex max-w-3xl flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-center text-xs text-warm-ivory/85 sm:text-sm"
              onClick={(event) => {
                event.stopPropagation();
              }}
            >
              <span className="inline-flex items-center gap-1.5 font-medium text-light-green">
                <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                {officeLabel}
              </span>
              {hasRegNumber && organization.registrationNumber && (
                <span className="inline-flex items-center gap-1.5 font-medium text-light-green">
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {organization.registrationNumber}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 shrink-0 text-light-green" aria-hidden="true" />
                {organizationLocation.address}
              </span>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
