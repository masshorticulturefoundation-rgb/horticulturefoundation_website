'use client';

import { useEffect, useRef, type CSSProperties, type PointerEvent, type RefObject } from 'react';
import { Eye, Sprout, Target } from 'lucide-react';
import { aboutContent } from '@/data/about/about-content';
import { organization } from '@/data/site/organization';
import { siteImages } from '@/config/images';
import { Container } from '@/components/layout/Container';
import { MaskedImage } from '@/components/motion/MaskedImage';

/**
 * Writes a 0–1 scroll progress to the --p CSS variable without re-rendering.
 * 0 = the measured element's top is at `from` (fraction of viewport height).
 * 1 = it has travelled to `to`. With reduced motion, --p is never set,
 * so every style falls back to its finished state.
 */
function useScrollProgress(
  measure: RefObject<HTMLElement | null>,
  from: number,
  to: number,
  target: RefObject<HTMLElement | null> = measure,
) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!measure.current || !target.current) return;
      const top = measure.current.getBoundingClientRect().top / window.innerHeight;
      const p = Math.min(1, Math.max(0, (from - top) / (from - to)));
      target.current.style.setProperty('--p', p.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [measure, target, from, to]);
}

/** Plays the entrance once. Content stays visible without JS or with reduced motion. */
function useEntrance(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.dataset.state = 'hidden';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.state = 'in';
        observer.disconnect();
      },
      { rootMargin: '0px 0px -20% 0px' },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, [ref]);
}

/** Feeds the cursor position to CSS for the card spotlight and image tilt. */
function trackPointer(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const el = e.currentTarget;
  const box = el.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width;
  const y = (e.clientY - box.top) / box.height;
  el.style.setProperty('--x', `${String(x * 100)}%`);
  el.style.setProperty('--y', `${String(y * 100)}%`);
  el.style.setProperty('--rx', `${String((0.5 - y) * 5)}deg`);
  el.style.setProperty('--ry', `${String((x - 0.5) * 5)}deg`);
}

function resetPointer(e: PointerEvent<HTMLElement>) {
  ['--x', '--y', '--rx', '--ry'].forEach((name) => e.currentTarget.style.removeProperty(name));
}

export function AboutStorySections() {
  const { whoWeAre, vision, mission } = aboutContent;
  const [lead = '', ...rest] = whoWeAre.paragraphs;
  const words = lead.split(' ');

  const sectionRef = useRef<HTMLElement>(null);
  const leadRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEntrance(sectionRef);
  useScrollProgress(leadRef, 0.9, 0.5); // words ink in
  useScrollProgress(imageRef, 0.95, 0.15); // image grows to full width
  useScrollProgress(cardsRef, 1, 0.55); // cards slide together

  const panels = [
    { id: 'vision', Icon: Eye, content: vision, side: -1, tone: 'bg-dark-green text-white', accent: 'text-light-green' },
    { id: 'mission', Icon: Target, content: mission, side: 1, tone: 'bg-white text-forest-green', accent: 'text-leaf-green' },
  ];

  return (
    <section
      ref={sectionRef}
      id="who-we-are"
      className="group/s overflow-clip bg-warm-ivory py-12 sm:py-20"
    >
      <Container>
        <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="font-serif text-lg text-leaf-green italic">{whoWeAre.eyebrow}</p>
            <h2 className="mt-2 font-serif text-3xl leading-[1.15] break-words sm:leading-[1.1] font-semibold tracking-tight text-forest-green sm:text-5xl lg:text-6xl">
              {whoWeAre.heading.split(' ').map((word, i) => (
                <span key={`${word}-${String(i)}`}>
                  <span className="inline-block overflow-hidden pb-1 align-bottom">
                    <span
                      className="inline-block transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[state=hidden]/s:translate-y-[110%]"
                      style={{ transitionDelay: `${String(i * 70)}ms` }}
                    >
                      {word}
                    </span>
                  </span>{' '}
                </span>
              ))}
            </h2>
          </div>

          <div>
            <p ref={leadRef} className="font-serif text-lg leading-snug text-forest-green sm:text-2xl">
              {words.map((word, i) => (
                <span
                  key={`${word}-${String(i)}`}
                  style={{
                    opacity: `clamp(0.15, calc(var(--p, 1) * ${String(words.length + 3)} - ${String(i)}), 1)`,
                  }}
                >
                  {word}{' '}
                </span>
              ))}
            </p>
            {rest.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-sm leading-relaxed text-charcoal/75">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Container>

      {/* Foundation image with smooth GPU-only scale */}
      <div
        ref={imageRef}
        className="relative mt-8 h-[55svh] min-h-80 overflow-hidden sm:mt-10 sm:h-[70svh] lg:h-[86svh] lg:min-h-96"
      >
        <div className="absolute inset-0 will-change-transform [transform:scale(calc(1.12_-_var(--p,1)*0.12))]">
          <MaskedImage
            src={siteImages.aboutIntro}
            alt={`${organization.name} agricultural community`}
            aspectClassName="h-full"
            className="h-full"
            width={1400}
            fallbackLabel={organization.name}
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark-green/70 via-transparent to-transparent" />
        <div className="absolute top-5 left-1/2 flex w-max max-w-[85%] -translate-x-1/2 items-center gap-2 rounded-2xl border border-white/40 bg-dark-green/80 px-4 py-2 text-center text-xs font-medium text-white sm:px-5 sm:text-sm">
          <Sprout className="h-4 w-4 shrink-0 text-light-green" aria-hidden="true" />
          <span>{whoWeAre.floatingLabel}</span>
        </div>
      </div>

      {/* Vision and Mission overlap the image to save height */}
      <Container>
        <div ref={cardsRef} className="relative z-10 -mt-10 grid gap-4 sm:-mt-24 md:grid-cols-2 md:gap-5 lg:-mt-32">
          {panels.map(({ id, Icon, content, side, tone, accent }) => (
            <div
              key={id}
              id={id}
              className="min-w-0 scroll-mt-24 [transform:translateY(calc((1_-_var(--p,1))*2rem))] md:[transform:translateX(calc((1_-_var(--p,1))*var(--from)))]"
              style={{ '--from': `${String(side * 12)}%` } as CSSProperties}
            >
              <div
                onPointerMove={trackPointer}
                onPointerLeave={resetPointer}
                className={`h-full rounded-[2rem] bg-[radial-gradient(420px_circle_at_var(--x,50%)_var(--y,-200%),rgba(132,190,90,0.22),transparent_60%)] p-6 shadow-xl transition-transform duration-300 ease-out [transform:perspective(900px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] sm:p-8 lg:p-10 ${tone}`}
              >
                <Icon className={`h-8 w-8 ${accent}`} strokeWidth={1.5} aria-hidden="true" />
                <p className={`mt-5 font-serif text-lg italic ${accent}`}>{content.eyebrow}</p>
                <h2 className="mt-1 font-serif text-2xl font-semibold sm:text-3xl">{content.heading}</h2>
                <p className="mt-3 text-sm leading-relaxed opacity-90 sm:text-base">{content.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}