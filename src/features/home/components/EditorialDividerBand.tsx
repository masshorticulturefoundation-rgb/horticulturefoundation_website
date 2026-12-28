import { ArrowDown } from 'lucide-react';
import { homeContent } from '@/data/home/home-content';

export function EditorialDividerBand() {
  const { editorialDivider } = homeContent;
  const loopItems = [...editorialDivider.items, ...editorialDivider.items];

  return (
    <aside
      aria-label="Section transition"
      className="relative flex items-center overflow-hidden border-y border-light-green/15 bg-dark-green text-warm-ivory"
    >
      {/* Left edge fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-dark-green to-transparent sm:w-20"
      />

      {/* Sleek single-line sans-serif marquee */}
      <div className="group flex-1 overflow-hidden py-3 sm:py-3.5">
        <div className="flex w-max items-center animate-marquee group-hover:[animation-play-state:paused]">
          {loopItems.map((item, idx) => (
            <div
              key={`${item}-${String(idx)}`}
              aria-hidden={idx >= editorialDivider.items.length}
              className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
            >
              <span className="font-sans text-xs font-medium tracking-[0.18em] text-warm-ivory/90 uppercase transition-colors duration-200 hover:text-light-green sm:text-[13px]">
                {item}
              </span>
              <span
                className="h-1 w-1 shrink-0 rounded-full bg-light-green/70"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Right edge fade + compact anchor pill */}
      <div className="relative z-10 flex shrink-0 items-center bg-gradient-to-l from-dark-green via-dark-green to-transparent py-2 pr-4 pl-8 sm:pr-6 sm:pl-14 lg:pr-8">
        <a
          href="#home-gallery"
          className="inline-flex items-center gap-1.5 rounded-full border border-light-green/30 bg-white/5 px-3 py-1 text-[11px] font-medium tracking-[0.14em] text-light-green uppercase backdrop-blur-sm transition-all duration-200 hover:border-light-green hover:bg-light-green hover:text-dark-green focus-visible:outline-2 focus-visible:outline-light-green"
        >
          <span>Gallery</span>
          <ArrowDown className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
