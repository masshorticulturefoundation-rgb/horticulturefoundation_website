import { m, useReducedMotion } from 'motion/react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Flame,
  Flower2,
  HandCoins,
  Heart,
  IndianRupee,
  Info,
  MapPin,
  Ruler,
  Sparkles,
  Sprout,
  Store,
  Sun,
  TrendingUp,
} from 'lucide-react';
import type { BrochureProjectDetails, Project } from '@/types';
import { Container } from '@/components/layout/Container';
import { MaskedImage } from '@/components/motion/MaskedImage';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '@/lib/motion';
import { cn } from '@/utils/cn';

const highlightIconMap = {
  ruler: Ruler,
  sprout: Sprout,
  'indian-rupee': IndianRupee,
  clock: Clock,
  calendar: Calendar,
  'map-pin': MapPin,
} as const;

const usesIconMap = {
  flower: Flower2,
  sparkles: Sparkles,
  flame: Flame,
  heart: Heart,
  sun: Sun,
  store: Store,
} as const;

export function ProjectOverview({
  project,
  brochure,
}: {
  project: Project;
  brochure: BrochureProjectDetails;
}) {
  const { overview, projectIdentity } = brochure;
  const reduce = useReducedMotion();

  return (
    <section
      id="overview"
      className="scroll-mt-24 bg-warm-ivory py-12 sm:py-16"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <MotionReveal className="lg:col-span-6">
            <p className="font-serif text-sm text-leaf-green italic sm:text-base">
              {projectIdentity.crop}
            </p>
            <h2 className="mt-1.5 font-serif text-3xl leading-tight font-semibold text-forest-green sm:text-4xl lg:text-5xl">
              {overview.heading}
            </h2>
            <p className="mt-4 font-serif text-lg leading-relaxed text-forest-green/90 sm:text-xl">
              {overview.summary}
            </p>
            <div className="mt-5 space-y-3 text-sm leading-relaxed text-charcoal/85 sm:text-base">
              {overview.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </MotionReveal>

          <MotionReveal direction="right" delay={0.08} className="lg:col-span-6">
            <div className="group relative overflow-hidden rounded-[2rem] shadow-lg">
              <MaskedImage
                src={project.overviewImage || project.image}
                alt="Bush Jasmine cultivation"
                aspectClassName="aspect-[4/3]"
                imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                width={1200}
                fallbackLabel="Bush Jasmine"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark-green/80 via-dark-green/15 to-transparent"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.2em] text-light-green uppercase">
                  <Flower2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Hybrid Variety
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-white sm:text-3xl">
                  Hybrid Bush Jasmine
                </h3>
              </div>
            </div>
          </MotionReveal>
        </div>

        {/* 7-Step Premium Interactive Project Path */}
        <div className="mt-14 sm:mt-16">
          <MotionReveal className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-leaf-green uppercase">
                Project Path
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-forest-green sm:text-3xl">
                From Registration to Payment
              </h3>
            </div>
            <p className="text-xs font-medium tracking-[0.14em] text-charcoal/60 uppercase">
              {String(projectIdentity.approachSteps.length)} Simple Steps
            </p>
          </MotionReveal>

          <ol className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {projectIdentity.approachSteps.map((step, idx) => {
              const isFinalStep = idx === projectIdentity.approachSteps.length - 1;
              return (
                <m.li
                  key={step}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.06,
                    ease: EASE_EDITORIAL,
                  }}
                  className={cn(
                    'group relative flex min-h-36 flex-col justify-between overflow-hidden rounded-2xl p-5 shadow-xs transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-xl sm:p-6',
                    isFinalStep
                      ? 'bg-dark-green text-white sm:col-span-2 lg:col-span-2'
                      : 'bg-white text-forest-green',
                  )}
                >
                  {/* Animated hover background fill sweep */}
                  {!isFinalStep && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-dark-green transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 motion-reduce:transition-none"
                    />
                  )}

                  {/* Top subtle progress accent line */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'pointer-events-none absolute inset-x-0 top-0 h-1 origin-left transition-transform duration-500',
                      isFinalStep
                        ? 'bg-light-green'
                        : 'scale-x-0 bg-light-green group-hover:scale-x-100',
                    )}
                  />

                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <span
                      className={cn(
                        'font-serif text-3xl leading-none font-semibold tabular-nums transition-colors duration-500 sm:text-4xl',
                        isFinalStep
                          ? 'text-light-green'
                          : 'text-leaf-green/55 group-hover:text-light-green',
                      )}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={cn(
                        'inline-flex h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-125',
                        isFinalStep
                          ? 'bg-light-green'
                          : 'bg-light-green/80 group-hover:bg-light-green',
                      )}
                      aria-hidden="true"
                    />
                  </div>

                  <p
                    className={cn(
                      'relative z-10 mt-6 text-sm leading-relaxed font-medium transition-colors duration-500 sm:text-[15px]',
                      isFinalStep
                        ? 'max-w-lg text-warm-ivory'
                        : 'text-charcoal/90 group-hover:text-white',
                    )}
                  >
                    {step}
                  </p>
                </m.li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}

export function ProjectHighlights({
  brochure,
}: {
  brochure: BrochureProjectDetails;
}) {
  return (
    <section className="border-y border-natural-beige/60 bg-white py-12 sm:py-16">
      <Container>
        <MotionReveal>
          <p className="text-xs font-semibold tracking-[0.18em] text-leaf-green uppercase">
            Key Numbers
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-semibold text-forest-green sm:text-3xl">
            Project Highlights
          </h2>
        </MotionReveal>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {brochure.highlights.map((item, idx) => {
            const Icon = highlightIconMap[item.iconName];
            const isFeatured = idx < 3;
            return (
              <MotionReveal key={item.label} delay={idx * 0.05}>
                <div
                  className={cn(
                    'group flex h-full items-start gap-4 rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md',
                    isFeatured
                      ? 'border-light-green bg-light-green/30 hover:border-forest-green/30'
                      : 'border-natural-beige/80 bg-warm-ivory/45 hover:border-leaf-green/60',
                  )}
                >
                  <span
                    className={cn(
                      'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-300',
                      isFeatured
                        ? 'bg-forest-green text-white group-hover:bg-dark-green'
                        : 'bg-white text-forest-green ring-1 ring-natural-beige/80 group-hover:bg-forest-green group-hover:text-white',
                    )}
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-[0.12em] text-charcoal/60 uppercase">
                      {item.label}
                    </p>
                    <p className="mt-1 font-serif text-2xl font-semibold text-dark-green">
                      {item.value}
                    </p>
                    {item.note && (
                      <p className="mt-1 text-xs text-charcoal/65">{item.note}</p>
                    )}
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export function JasmineUses({
  brochure,
}: {
  brochure: BrochureProjectDetails;
}) {
  const { whyJasmine, uses } = brochure;

  return (
    <section id="market" className="scroll-mt-24 bg-warm-ivory py-14 sm:py-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Why Grow Jasmine */}
          <MotionReveal className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-leaf-green uppercase">
              Opportunity
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-forest-green sm:text-4xl">
              {whyJasmine.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal/85">
              {whyJasmine.intro}
            </p>
            <ul className="mt-5 space-y-3">
              {whyJasmine.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 rounded-xl border border-natural-beige/70 bg-white p-4 text-sm leading-relaxed text-charcoal/90"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-leaf-green"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-charcoal/70">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-leaf-green" aria-hidden="true" />
              <span>{whyJasmine.explanation}</span>
            </p>
          </MotionReveal>

          {/* Uses of Jasmine */}
          <MotionReveal direction="right" delay={0.08} className="lg:col-span-6">
            <div className="h-full rounded-[2rem] bg-dark-green p-6 text-white sm:p-9">
              <p className="text-xs font-semibold tracking-[0.18em] text-light-green uppercase">
                Everyday Demand
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-white sm:text-3xl">
                {uses.heading}
              </h3>

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {uses.items.map((item) => {
                  const Icon = usesIconMap[item.iconName];
                  return (
                    <li
                      key={item.label}
                      className="flex items-start gap-3 rounded-2xl border border-white/12 bg-white/5 p-4 transition-colors duration-200 hover:border-light-green/40 hover:bg-white/10"
                    >
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-light-green/15 text-light-green"
                        aria-hidden="true"
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <span className="text-sm leading-snug text-warm-ivory/90">
                        {item.label}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}

export function MarketDemand({
  brochure,
}: {
  brochure: BrochureProjectDetails;
}) {
  const { marketDemand } = brochure;

  return (
    <section className="border-t border-natural-beige/60 bg-white py-14 sm:py-20">
      <Container>
        <MotionReveal>
          <div className="grid items-center gap-8 rounded-[2rem] border border-natural-beige/80 bg-warm-ivory/60 p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.18em] text-leaf-green uppercase">
                Market Range
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold text-forest-green sm:text-4xl">
                {marketDemand.heading}
              </h2>
              <div className="mt-5 flex items-center gap-4 rounded-2xl border border-forest-green/20 bg-white p-5 shadow-xs">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-light-green/55 text-forest-green"
                  aria-hidden="true"
                >
                  <HandCoins className="h-6 w-6" />
                </span>
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-leaf-green uppercase">
                    <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                    {marketDemand.priceLabel}
                  </p>
                  <p className="mt-1 font-serif text-3xl font-semibold text-dark-green sm:text-4xl">
                    {marketDemand.priceRange}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <p className="rounded-2xl border border-natural-beige/80 bg-white p-5 text-sm leading-relaxed text-charcoal/85 sm:text-base">
                {marketDemand.priceExplanation}
              </p>

              <div>
                <h3 className="text-xs font-semibold tracking-[0.16em] text-charcoal/65 uppercase">
                  {marketDemand.occasionsHeading}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2.5">
                  {marketDemand.occasions.map((occasion) => (
                    <li
                      key={occasion}
                      className="inline-flex items-center gap-2 rounded-full border border-forest-green/20 bg-light-green/35 px-4 py-2 text-sm font-medium text-forest-green"
                    >
                      <Calendar className="h-3.5 w-3.5 text-leaf-green" aria-hidden="true" />
                      <span>{occasion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
