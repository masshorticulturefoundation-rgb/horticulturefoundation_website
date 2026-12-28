import { useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import type { OrganizationLocation } from '@/types';

interface OrganizationMapProps {
  location: OrganizationLocation;
}

export function OrganizationMap({ location }: OrganizationMapProps) {
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const resolvedEmbedUrl =
    location.embedUrl?.trim() ||
    (location.latitude !== null && location.longitude !== null
      ? `https://www.google.com/maps?q=${String(location.latitude)},${String(location.longitude)}&z=15&output=embed`
      : null);

  if (!resolvedEmbedUrl) {
    return (
      <div
        role="region"
        aria-label={`${location.organizationName} office location placeholder`}
        className="flex min-h-[320px] flex-col items-center justify-center rounded-3xl border border-dashed border-natural-beige bg-gradient-to-br from-warm-ivory via-white to-light-green/25 p-8 text-center shadow-xs sm:min-h-[360px]"
      >
        <span
          className="flex h-14 w-14 items-center justify-center rounded-full bg-light-green/60 text-forest-green"
          aria-hidden="true"
        >
          <MapPin className="h-7 w-7" />
        </span>
        <h3 className="mt-4 font-serif text-xl font-semibold text-forest-green">
          Registered Office Location
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-charcoal/80">
          {location.address}
        </p>
        <p className="mt-4 inline-flex items-center rounded-full border border-natural-beige bg-white px-4 py-1.5 text-xs font-medium text-leaf-green">
          Map location will be available soon.
        </p>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-natural-beige/80 bg-white shadow-sm">
      {!iframeLoaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-warm-ivory text-sm text-charcoal/70"
        >
          Loading map...
        </div>
      )}
      <iframe
        title={`${location.organizationName} Registered Office Map`}
        src={resolvedEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        onLoad={() => {
          setIframeLoaded(true);
        }}
        className="h-[340px] w-full border-0 sm:h-[380px]"
        allowFullScreen={false}
      />
      {location.googleMapsUrl && (
        <div className="flex items-center justify-between border-t border-natural-beige/60 bg-warm-ivory/70 px-5 py-3 text-xs text-charcoal/80">
          <span className="truncate pr-3">{location.address}</span>
          <a
            href={location.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 font-semibold text-forest-green hover:underline"
          >
            Open in Maps
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
