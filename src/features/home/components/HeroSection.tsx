import { useEffect, useState } from 'react';
import { m, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight, Pause, Play } from 'lucide-react';
import { homeContent } from '@/data/home/home-content';
import { homeHeroSlides, siteImages, type HeroSlide } from '@/config/images';
import {
  EASE_EDITORIAL,
  fadeUpVariants,
  staggerContainerVariants,
} from '@/lib/motion';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import {
  buildCloudinarySrcSet,
  optimizeCloudinaryUrl,
} from '@/utils/cloudinary-url';
import { cn } from '@/utils/cn';

const SLIDE_INTERVAL_MS = 6000;

export function HeroSection() {
  const { hero } = homeContent;
  const shouldReduceMotion = useReducedMotion();

  const slides: HeroSlide[] =
    homeHeroSlides.filter((s) => s.src.trim().length > 0).length > 0
      ? homeHeroSlides.filter((s) => s.src.trim().length > 0)
      : siteImages.homeHero.trim().length > 0
        ? [
          {
            src: siteImages.homeHero,
            alt: 'Lush green horticultural fields',
          },
        ]
        : [];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(() =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  const hasMultipleSlides = slides.length > 1;

  useEffect(() => {
    if (!hasMultipleSlides || isPaused) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);

    return () => {
      clearInterval(timer);
    };
  }, [hasMultipleSlides, isPaused, slides.length]);

  return (
    <section className="relative overflow-hidden bg-dark-green pb-14 pt-10 text-white sm:pb-18 sm:pt-14 lg:pb-28 lg:pt-24">
      {slides.map((slide, index) => {
        const isActive = index === activeIndex;
        return (
          <m.img
            key={`${slide.src}-${String(index)}`}
            src={optimizeCloudinaryUrl(slide.src, { width: 1600 })}
            srcSet={buildCloudinarySrcSet(slide.src, [640, 1024, 1440, 1920])}
            sizes="100vw"
            alt={slide.alt}
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding={index === 0 ? 'sync' : 'async'}
            aria-hidden={!isActive}
            initial={false}
            animate={{
              opacity: isActive ? 1 : 0,
              scale: isActive && !shouldReduceMotion ? 1.06 : 1,
            }}
            transition={{
              opacity: { duration: 1.0, ease: EASE_EDITORIAL },
              scale: { duration: 7.5, ease: 'easeOut' },
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        );
      })}

      <div
        className="absolute inset-0 bg-gradient-to-r from-dark-green/80 via-dark-green/45 to-forest-green/15"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <m.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-2xl"
        >
          <m.p
            variants={fadeUpVariants}
            className="text-[11px] font-semibold tracking-[0.22em] text-light-green uppercase sm:text-xs"
          >
            {hero.eyebrow}
          </m.p>
          <m.h1
            variants={fadeUpVariants}
            className="mt-2.5 font-serif text-3xl leading-tight font-semibold text-white sm:mt-3 sm:text-4xl lg:text-5xl"
          >
            {hero.headline}
          </m.h1>
          <m.p
            variants={fadeUpVariants}
            className="mt-3 max-w-xl text-sm leading-relaxed text-warm-ivory/90 sm:mt-4 sm:text-base"
          >
            {hero.description}
          </m.p>

          <m.div
            variants={fadeUpVariants}
            className="mt-5 flex flex-wrap items-center gap-3 sm:mt-6 sm:gap-4"
          >
            <Button as="link" to={hero.primaryCtaTo} variant="accent" size="lg">
              {hero.primaryCtaLabel}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Button>

            {hero.videoUrl && (
              <Button
                as="a"
                href={hero.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="lg"
                className="border-white/50 text-white hover:border-white hover:bg-white/10"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                {hero.videoLabel ?? 'Watch Video'}
              </Button>
            )}
          </m.div>
        </m.div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 sm:mt-9">
          {hasMultipleSlides ? (
            <div
              className="flex items-center gap-3"
              aria-label="Hero slideshow controls"
            >
              <div className="flex items-center gap-2">
                {slides.map((slide, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={`dot-${slide.src}-${String(index)}`}
                      type="button"
                      aria-label={`Show slide ${String(index + 1)} of ${String(slides.length)}`}
                      aria-pressed={isActive}
                      onClick={() => {
                        setActiveIndex(index);
                      }}
                      className={cn(
                        'h-2.5 rounded-full transition-all duration-300',
                        isActive
                          ? 'w-7 bg-light-green'
                          : 'w-2.5 bg-white/45 hover:bg-white/75',
                      )}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsPaused((prev) => !prev);
                }}
                aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
              >
                {isPaused ? (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          ) : (
            <div />
          )}

          <a
            href="#focus-areas"
            className="hidden items-center gap-2 text-xs font-medium tracking-widest text-warm-ivory/80 uppercase transition-colors hover:text-white sm:inline-flex"
          >
            <span>Scroll to explore</span>
            <m.span
              animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </m.span>
          </a>
        </div>
      </Container>
    </section>
  );
}
