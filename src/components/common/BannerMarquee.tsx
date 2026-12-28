interface BannerMarqueeProps {
  items: ReadonlyArray<string | undefined | null>;
}

/**
 * Smooth running marquee strip placed beneath page banners (except Home).
 * Pauses on hover and respects prefers-reduced-motion via CSS.
 */
export function BannerMarquee({ items }: BannerMarqueeProps) {
  const cleanItems = items
    .map((item) => item?.trim())
    .filter((item): item is string => Boolean(item && item.length > 0));

  if (cleanItems.length === 0) return null;

  const phrase = cleanItems.join('  —  ');

  return (
    <div
      aria-hidden="true"
      className="group/marquee overflow-hidden border-b border-natural-beige/70 bg-forest-green py-2.5 text-light-green select-none"
    >
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-serif text-xs italic tracking-wide group-hover/marquee:[animation-play-state:paused] sm:text-sm">
        <span>{phrase}</span>
        <span className="text-white/40">—</span>
        <span>{phrase}</span>
        <span className="text-white/40">—</span>
        <span>{phrase}</span>
        <span className="text-white/40">—</span>
        <span>{phrase}</span>
        <span className="text-white/40">—</span>
      </div>
    </div>
  );
}
