import { useRef, useState, type PointerEvent } from 'react';
import {
  AnimatePresence,
  m,
  stagger,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { ArrowRight, Building2, Eye, MapPin, Target } from 'lucide-react';
import { homeContent } from '@/data/home/home-content';
import { aboutContent } from '@/data/about/about-content';
import { organization } from '@/data/site/organization';
import { siteImages } from '@/config/images';
import { Container } from '@/components/layout/Container';
import { AboutShowcaseImage } from '@/components/common/AboutShowcaseImage';
import { Button } from '@/components/ui/Button';
import { EASE_EDITORIAL } from '@/lib/motion';
import { optimizeCloudinaryUrl } from '@/utils/cloudinary-url';
import { cn } from '@/utils/cn';

type PillarTab = 'vision' | 'mission';

/** A word that darkens as the reader scrolls past it. */
function InkWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <m.span style={{ opacity }}>{word} </m.span>;
}

/** Feeds the cursor position to CSS for the spotlight. */
function spotlight(e: PointerEvent<HTMLElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${String(e.clientX - box.left)}px`);
  e.currentTarget.style.setProperty('--y', `${String(e.clientY - box.top)}px`);
}

export function AboutPreviewSection() {
  const { aboutPreview } = homeContent;
  const reduce = useReducedMotion();

  const pillars = [
    { key: 'vision' as const, Icon: Eye, ...aboutContent.vision },
    { key: 'mission' as const, Icon: Target, ...aboutContent.mission },
  ].filter((p) => p.description.trim().length > 0);

  const [activeKey, setActiveKey] = useState<PillarTab>('vision');
  const active = pillars.find((p) => p.key === activeKey) ?? pillars[0];
  const introWords = aboutContent.introduction.split(' ');
  const logoSrc = siteImages.logo
    ? optimizeCloudinaryUrl(siteImages.logo, { width: 640, crop: 'limit' })
    : '';

  const introRef = useRef<HTMLParagraphElement>(null);
  const stagesRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: intro } = useScroll({
    target: introRef,
    offset: ['start 0.9', 'end 0.55'],
  });
  const { scrollYProgress: path } = useScroll({
    target: stagesRef,
    offset: ['start 0.95', 'end 0.65'],
  });

  const lineScale = useSpring(path, { stiffness: 120, damping: 30 });

  return (
    <section
      id="about-foundation"
      className="overflow-clip bg-warm-ivory py-16 sm:py-24"
    >
      {/* 1. Prominent Logo Introduction + Editorial Text */}
      <Container>
        <div className="grid items-center gap-8 border-t border-natural-beige/80 pt-10 sm:pt-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Eye-Catching Centerpiece Foundation Emblem */}
          <div className="flex justify-center lg:col-span-5 lg:justify-center">
            {logoSrc && (
              <m.div
                initial={reduce ? false : { opacity: 0, scale: 0.86 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
                className="group relative flex h-44 w-44 shrink-0 items-center justify-center rounded-full bg-white p-4 shadow-[0_28px_70px_-20px_rgba(18,61,37,0.34)] ring-1 ring-forest-green/15 transition-all duration-500 hover:scale-[1.03] hover:shadow-[0_32px_80px_-18px_rgba(18,61,37,0.42)] sm:h-56 sm:w-56 lg:h-64 lg:w-64 lg:p-5"
              >
                {/* Soft radial botanical halo */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-gradient-to-br from-light-green/55 via-leaf-green/15 to-transparent blur-2xl"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-full border-2 border-dashed border-leaf-green/40 transition-transform duration-1000 ease-out group-hover:rotate-45 sm:-inset-3.5"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-6 rounded-full border border-forest-green/10 sm:-inset-7"
                />
                <img
                  src={logoSrc}
                  alt={`${organization.name} emblem`}
                  width={256}
                  height={256}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full rounded-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </m.div>
            )}
          </div>

          {/* Right: Heading, Tagline, Intro & CTA */}
          <div className="min-w-0 text-center lg:col-span-7 lg:text-left">
            <p className="font-serif text-base text-leaf-green italic sm:text-lg">
              {aboutPreview.eyebrow}
            </p>
            <m.h2
              initial={reduce ? false : 'hidden'}
              whileInView="shown"
              viewport={{ once: true, amount: 0.6 }}
              transition={{ delayChildren: stagger(0.07) }}
              className="mt-1 font-serif text-3xl leading-[1.12] font-semibold break-words text-forest-green sm:text-5xl lg:text-6xl"
            >
              {aboutPreview.title.split(' ').map((word, i) => (
                <span key={`${word}-${String(i)}`}>
                  <span className="inline-block overflow-hidden pb-1 align-bottom">
                    <m.span
                      className="inline-block"
                      variants={{ hidden: { y: '110%' }, shown: { y: 0 } }}
                      transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
                    >
                      {word}
                    </m.span>
                  </span>{' '}
                </span>
              ))}
            </m.h2>

            <p className="mt-2.5 text-xs font-semibold tracking-[0.2em] text-leaf-green uppercase">
              {organization.tagline}
            </p>

            <p
              ref={introRef}
              className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-charcoal sm:text-lg lg:mx-0"
            >
              {reduce
                ? aboutContent.introduction
                : introWords.map((word, i) => (
                    <InkWord
                      key={`${word}-${String(i)}`}
                      word={word}
                      progress={intro}
                      range={[
                        i / introWords.length,
                        (i + 1) / introWords.length,
                      ]}
                    />
                  ))}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <Button
                as="link"
                to={aboutPreview.ctaTo}
                variant="primary"
                size="md"
              >
                {aboutPreview.ctaLabel}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>

              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-medium text-charcoal/70 sm:text-sm">
                <span className="inline-flex items-center gap-1.5 text-forest-green">
                  <Building2 className="h-4 w-4 shrink-0 text-leaf-green" aria-hidden="true" />
                  Registered Co-operative Office
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 shrink-0 text-leaf-green" aria-hidden="true" />
                  Alathur, Palakkad
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* 2. Balanced Editorial Bento: Contained Foundation Image + Vision/Mission Panel */}
      <Container className="mt-10 sm:mt-14">
        <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-7">
          {/* Left: Sized-right Foundation Photograph (big & clear, not full-bleed giant) */}
          <div className="flex flex-col justify-center overflow-hidden rounded-[2rem] bg-dark-green shadow-lg lg:col-span-7">
            <AboutShowcaseImage
              src={siteImages.aboutIntro}
              alt={`${organization.name} overview`}
              badgeLabel={aboutContent.whoWeAre.floatingLabel}
            />
          </div>

          {/* Right: Interactive Vision & Mission Panel */}
          <div
            onPointerMove={spotlight}
            className="flex flex-col justify-center rounded-[2rem] bg-dark-green bg-[radial-gradient(450px_circle_at_var(--x,100%)_var(--y,0%),rgba(132,190,90,0.25),transparent_65%)] p-6 text-white shadow-xl sm:p-8 lg:col-span-5 lg:p-9"
          >
            <div>
              <div
                role="tablist"
                aria-label="Vision and Mission"
                className="inline-flex flex-wrap rounded-full bg-white/10 p-1"
              >
                {pillars.map(({ key, Icon, title }) => (
                  <button
                    key={key}
                    id={`pillar-tab-${key}`}
                    role="tab"
                    type="button"
                    aria-selected={active.key === key}
                    aria-controls="pillar-panel"
                    onClick={() => {
                      setActiveKey(key);
                    }}
                    className={cn(
                      'relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors',
                      active.key === key
                        ? 'text-forest-green'
                        : 'text-white/80 hover:text-white',
                    )}
                  >
                    {active.key === key && (
                      <m.span
                        layoutId="home-about-pillar"
                        className="absolute inset-0 rounded-full bg-warm-ivory"
                      />
                    )}
                    <Icon className="relative h-4 w-4" aria-hidden="true" />
                    <span className="relative">{title}</span>
                  </button>
                ))}
              </div>

              <div
                id="pillar-panel"
                role="tabpanel"
                aria-labelledby={`pillar-tab-${active.key}`}
                className="mt-6 min-h-40"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <m.div
                    key={active.key}
                    initial={{ opacity: 0, y: reduce ? 0 : 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: reduce ? 0 : -18 }}
                    transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                  >
                    <h3 className="font-serif text-2xl leading-snug font-semibold sm:text-3xl">
                      {active.heading}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-warm-ivory/90 sm:text-[15px]">
                      {active.description}
                    </p>
                  </m.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Full-Width 4-Stage Horizontal Approach Strip */}
        <div ref={stagesRef} className="mt-10 sm:mt-12">
          <div className="mb-4 flex items-center gap-4">
            <p className="shrink-0 text-[11px] font-semibold tracking-[0.2em] text-leaf-green uppercase">
              How We Work
            </p>
            <div className="h-px flex-1 bg-natural-beige">
              <m.div
                style={reduce ? undefined : { scaleX: lineScale }}
                className="h-full origin-left bg-forest-green"
              />
            </div>
          </div>

          <ol className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {aboutContent.approachSection.stages.map((stage) => (
              <li
                key={stage.stage}
                className="group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-natural-beige bg-white p-4 sm:p-5"
              >
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-forest-green transition-transform duration-500 ease-out group-hover:scale-y-100 motion-reduce:transition-none" />
                <span className="relative font-serif text-3xl text-leaf-green transition-colors duration-500 group-hover:text-light-green">
                  {String(stage.stage).padStart(2, '0')}
                </span>
                <h4 className="relative mt-4 font-serif text-sm font-semibold break-words text-forest-green transition-colors duration-500 group-hover:text-white sm:text-base">
                  {stage.title}
                </h4>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
