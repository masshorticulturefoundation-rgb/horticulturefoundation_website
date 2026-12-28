import { useRef } from 'react';
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '@/lib/motion';

interface ScrollTimelineProps {
  items: string[];
}

export function ScrollTimeline({ items }: ScrollTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 60%'],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="relative pl-9">
      {/* Static track */}
      <div
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-3.5 w-0.5 bg-natural-beige/70"
      />
      {/* Animated scroll-progress line */}
      <m.div
        aria-hidden="true"
        style={{
          scaleY: shouldReduceMotion ? 1 : scaleY,
          transformOrigin: 'top',
        }}
        className="absolute top-2 bottom-2 left-3.5 w-0.5 bg-forest-green"
      />

      <ol className="space-y-4">
        {items.map((item, index) => (
          <m.li
            key={item}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: 0.45,
              delay: index * 0.06,
              ease: EASE_EDITORIAL,
            }}
            className="group relative flex items-start gap-3 text-xs leading-relaxed text-charcoal/90 sm:text-sm"
          >
            <span
              aria-hidden="true"
              className="absolute -left-9 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-white bg-forest-green text-[11px] font-semibold text-white shadow-xs transition-transform duration-200 group-hover:scale-110"
            >
              {index + 1}
            </span>
            <span className="pt-0.5">{item}</span>
          </m.li>
        ))}
      </ol>
    </div>
  );
}
