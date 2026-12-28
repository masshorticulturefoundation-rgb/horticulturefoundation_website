import { useRef, useState } from 'react';
import { m, useInView, useReducedMotion } from 'motion/react';
import { ArrowRight, Pause, Play, Plus } from 'lucide-react';
import { groups } from '@/data/groups/groups';
import { homeContent } from '@/data/home/home-content';
import { Container } from '@/components/layout/Container';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { Button } from '@/components/ui/Button';
import { GroupCard } from '@/features/groups/components/GroupCard';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '@/lib/motion';

export function CommunityPreviewSection() {
  const { communityPreview } = homeContent;
  const publishedGroups = groups.filter((group) => group.isPublished);
  const [activeId, setActiveId] = useState(publishedGroups[0]?.id);
  const active = publishedGroups.find((group) => group.id === activeId) ?? publishedGroups[0];
  const reduce = useReducedMotion();
  const showcaseRef = useRef<HTMLDivElement>(null);
  const inView = useInView(showcaseRef, { amount: 0.25 });
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const playing = inView && !hovering && !focused && !stopped && !reduce && publishedGroups.length > 1;

  const showNext = () => {
    const index = publishedGroups.findIndex((group) => group.id === active?.id);
    setActiveId(publishedGroups[(index + 1) % publishedGroups.length]?.id);
  };

  return (
    <section className="bg-warm-ivory py-16 sm:py-24">
      <Container>
        {/* Editorial header: title left, text and button right */}
        <MotionReveal className="grid gap-5 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] text-leaf-green uppercase">{communityPreview.eyebrow}</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight font-semibold text-forest-green sm:text-5xl">
              {communityPreview.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-charcoal/75">{communityPreview.subtitle}</p>
            <div className="mt-5">
              <Button as="link" to={communityPreview.ctaTo} variant="secondary" size="md">
                {communityPreview.ctaLabel}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </MotionReveal>

        <div
          ref={showcaseRef}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHovering(true)}
          onPointerLeave={() => setHovering(false)}
          onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
          onBlur={() => setFocused(false)}
          className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-12"
        >
          {/* Large index of groups */}
          <ul className="lg:col-span-7">
            {publishedGroups.map((group, index) => {
              const selected = group.id === active?.id;
              return (
                <m.li
                  key={group.id}
                  initial={reduce ? false : { opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.6, delay: index * 0.08, ease: EASE_EDITORIAL }}
                  className="relative border-b border-natural-beige"
                >
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveId(group.id)}
                    onMouseEnter={() => setActiveId(group.id)}
                    onFocus={() => setActiveId(group.id)}
                    className="group flex w-full cursor-pointer items-center gap-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-forest-green sm:py-7"
                  >
                    <span className="w-8 text-sm text-charcoal/50">{String(index + 1).padStart(2, '0')}</span>
                    <span
                      className={`flex-1 font-serif text-2xl font-semibold transition-all duration-500 motion-reduce:transition-none sm:text-4xl ${
                        selected ? 'translate-x-2 text-forest-green' : 'text-charcoal/40 group-hover:text-forest-green'
                      }`}
                    >
                      {group.name}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                        selected ? 'rotate-45 border-dark-green bg-dark-green text-white' : 'border-natural-beige text-forest-green'
                      }`}
                    >
                      <Plus className="h-5 w-5" />
                    </span>
                  </button>

                  {/* Timer line: when it fills, the next group appears */}
                  {selected && (
                    <m.span
                      key={playing ? 'playing' : 'paused'}
                      aria-hidden="true"
                      initial={{ scaleX: playing ? 0 : 1 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: playing ? 4.5 : 0, ease: 'linear' }}
                      onAnimationComplete={() => playing && showNext()}
                      className="absolute -bottom-px left-0 h-0.5 w-full origin-left bg-forest-green"
                    />
                  )}
                </m.li>
              );
            })}
          </ul>

          {/* Preview: cards share one cell, so the height never jumps */}
          <div className="order-first lg:order-none lg:col-span-5">
            <div className="mx-auto grid max-w-md lg:sticky lg:top-28">
              {publishedGroups.map((group) => {
                const selected = group.id === active?.id;
                return (
                  <m.div
                    key={group.id}
                    initial={false}
                    animate={
                      selected
                        ? { opacity: 1, y: 0, scale: 1, visibility: 'visible' }
                        : { opacity: 0, y: reduce ? 0 : 28, scale: reduce ? 1 : 0.95, transitionEnd: { visibility: 'hidden' } }
                    }
                    transition={{ duration: reduce ? 0 : 0.7, ease: EASE_EDITORIAL }}
                    className="col-start-1 row-start-1 [&>*]:h-full"
                  >
                    <GroupCard group={group} />
                  </m.div>
                );
              })}
            </div>
            {!reduce && publishedGroups.length > 1 && (
              <button
                type="button"
                onClick={() => setStopped((value) => !value)}
                className="mx-auto mt-4 flex cursor-pointer items-center gap-2 text-xs font-medium text-forest-green"
              >
                {stopped ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
                {stopped ? 'Play' : 'Pause'}
              </button>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}