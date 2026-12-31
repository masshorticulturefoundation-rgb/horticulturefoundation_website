import { useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Eye,
  IndianRupee,
  Info,
  RefreshCw,
  Ruler,
  Sprout,
  Store,
  Wrench,
} from 'lucide-react';
import type { BrochureProjectDetails, Project } from '@/types';
import { Container } from '@/components/layout/Container';
import { MaskedImage } from '@/components/motion/MaskedImage';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { EASE_EDITORIAL } from '@/lib/motion';
import { cn } from '@/utils/cn';

const supportIconMap = {
  sprout: Sprout,
  'book-open': BookOpen,
  eye: Eye,
  refresh: RefreshCw,
  wrench: Wrench,
  store: Store,
} as const;

export function LandAndRegistration({
  brochure,
}: {
  brochure: BrochureProjectDetails;
}) {
  const { landRequirements, registration } = brochure;

  return (
    <section className="bg-warm-ivory py-14 sm:py-20">
      <Container>
        <div className="grid gap-7 lg:grid-cols-12">
          {/* Land & Plant Requirements */}
          <MotionReveal className="lg:col-span-6">
            <div className="flex h-full flex-col rounded-[2rem] border border-natural-beige/80 bg-white p-6 shadow-xs sm:p-9">
              <p className="text-xs font-semibold tracking-[0.18em] text-leaf-green uppercase">
                Plot Setup
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-forest-green sm:text-3xl">
                {landRequirements.heading}
              </h2>

              <div className="mt-5 grid grid-cols-2 gap-3.5">
                <div className="rounded-2xl bg-light-green/35 p-4">
                  <Ruler className="h-5 w-5 text-forest-green" aria-hidden="true" />
                  <p className="mt-2 text-xs text-charcoal/65">Land Area</p>
                  <p className="font-serif text-xl font-semibold text-dark-green sm:text-2xl">
                    {landRequirements.landArea}
                  </p>
                </div>
                <div className="rounded-2xl bg-light-green/35 p-4">
                  <Sprout className="h-5 w-5 text-forest-green" aria-hidden="true" />
                  <p className="mt-2 text-xs text-charcoal/65">Plant Quantity</p>
                  <p className="font-serif text-xl font-semibold text-dark-green sm:text-2xl">
                    {landRequirements.plantCount}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-charcoal/85 sm:text-base">
                {landRequirements.summary}
              </p>

              <ul className="mt-5 space-y-2.5">
                {landRequirements.checklist.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-charcoal/90">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-leaf-green"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </MotionReveal>

          {/* Registration & Participation */}
          <MotionReveal direction="right" delay={0.08} className="lg:col-span-6">
            <div className="flex h-full flex-col rounded-[2rem] bg-dark-green p-6 text-white shadow-md sm:p-9">
              <p className="text-xs font-semibold tracking-[0.18em] text-light-green uppercase">
                Registration
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-white sm:text-3xl">
                {registration.heading}
              </h2>

              <div className="mt-5 flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4">
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-light-green text-dark-green"
                  aria-hidden="true"
                >
                  <IndianRupee className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-serif text-2xl font-semibold text-white sm:text-3xl">
                    {registration.amount}
                  </p>
                  <p className="text-xs leading-snug text-warm-ivory/80">
                    {registration.amountNote}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-warm-ivory/85 sm:text-base">
                {registration.description}
              </p>

              <ol className="mt-5 space-y-3">
                {registration.steps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-warm-ivory/90">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-light-green/20 text-xs font-semibold text-light-green">
                      {String(idx + 1)}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}

export function OrganisationSupport({
  brochure,
}: {
  brochure: BrochureProjectDetails;
}) {
  const { organisationSupport, farmerResponsibilities } = brochure;

  return (
    <section className="border-t border-natural-beige/60 bg-white py-14 sm:py-20">
      <Container>
        <MotionReveal>
          <p className="text-xs font-semibold tracking-[0.18em] text-leaf-green uppercase">
            Support System
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-semibold text-forest-green sm:text-4xl">
            {organisationSupport.heading}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-charcoal/80 sm:text-base">
            {organisationSupport.intro}
          </p>
        </MotionReveal>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {organisationSupport.items.map((item, idx) => {
            const Icon = supportIconMap[item.iconName];
            return (
              <MotionReveal key={item.title} delay={idx * 0.05}>
                <article className="group flex h-full flex-col rounded-2xl border border-natural-beige/80 bg-warm-ivory/40 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-forest-green/35 hover:bg-white hover:shadow-md sm:p-6">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-light-green/55 text-forest-green transition-colors duration-300 group-hover:bg-forest-green group-hover:text-white"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-forest-green">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                    {item.description}
                  </p>
                </article>
              </MotionReveal>
            );
          })}
        </div>

        {/* Farmer Responsibilities */}
        <MotionReveal delay={0.1} className="mt-10">
          <div className="rounded-[2rem] border border-natural-beige/80 bg-warm-ivory/70 p-6 sm:p-9">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-leaf-green uppercase">
                  <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Farmer Responsibilities
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-forest-green sm:text-3xl">
                  {farmerResponsibilities.heading}
                </h3>
              </div>
              <p className="max-w-md text-sm text-charcoal/75">
                {farmerResponsibilities.intro}
              </p>
            </div>

            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {farmerResponsibilities.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-natural-beige/70 bg-white p-4 text-sm leading-snug text-charcoal/90"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-leaf-green"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-charcoal/70">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-leaf-green" aria-hidden="true" />
              <span>{farmerResponsibilities.costAllocationNote}</span>
            </p>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}

export function CultivationStages({
  project,
  brochure,
}: {
  project: Project;
  brochure: BrochureProjectDetails;
}) {
  const { cultivationStages } = brochure;
  const [activeCode, setActiveCode] = useState(
    cultivationStages.stages[0]?.code ?? 'A',
  );
  const reduce = useReducedMotion();
  const activeStage =
    cultivationStages.stages.find((s) => s.code === activeCode) ??
    cultivationStages.stages[0];

  return (
    <section
      id="grow"
      className="scroll-mt-24 bg-dark-green py-14 text-white sm:py-20"
    >
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <MotionReveal className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.18em] text-light-green uppercase">
              Step-by-Step Guide
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-white sm:text-4xl">
              {cultivationStages.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-warm-ivory/80 sm:text-base">
              {cultivationStages.intro}
            </p>

            <div className="mt-6 overflow-hidden rounded-2xl border border-white/15">
              <MaskedImage
                src={project.activitiesImage || project.image}
                alt="Jasmine cultivation and field care"
                aspectClassName="aspect-[4/3]"
                width={900}
                fallbackLabel="Field Activities"
              />
            </div>
          </MotionReveal>

          <div className="lg:col-span-7">
            {/* Interactive Stage Tabs */}
            <div
              role="tablist"
              aria-label="Cultivation stages"
              className="grid grid-cols-2 gap-2 sm:grid-cols-4"
            >
              {cultivationStages.stages.map((stage) => {
                const isSelected = stage.code === activeStage.code;
                return (
                  <button
                    key={stage.code}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveCode(stage.code);
                    }}
                    className={cn(
                      'relative cursor-pointer rounded-2xl border px-3 py-3 text-left transition-colors',
                      isSelected
                        ? 'border-light-green bg-light-green text-dark-green'
                        : 'border-white/15 bg-white/5 text-warm-ivory/85 hover:border-white/35 hover:bg-white/10',
                    )}
                  >
                    <span className="block text-[11px] font-semibold tracking-[0.14em] uppercase opacity-75">
                      Stage {stage.code}
                    </span>
                    <span className="mt-0.5 block font-serif text-sm font-semibold">
                      {stage.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Details */}
            <div className="mt-5 min-h-56 rounded-2xl border border-white/15 bg-white/5 p-6 sm:p-8">
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={activeStage.code}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: EASE_EDITORIAL }}
                >
                  <p className="text-xs font-semibold tracking-[0.16em] text-light-green uppercase">
                    Stage {activeStage.code}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-white">
                    {activeStage.title}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {activeStage.steps.map((step) => (
                      <li
                        key={step}
                        className="flex items-start gap-3 text-sm leading-relaxed text-warm-ivory/90 sm:text-base"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-light-green"
                          aria-hidden="true"
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </m.div>
              </AnimatePresence>
            </div>

            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-warm-ivory/70">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-light-green" aria-hidden="true" />
              <span>{cultivationStages.technicalNote}</span>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function HarvestingSection({
  brochure,
}: {
  brochure: BrochureProjectDetails;
}) {
  const { harvesting } = brochure;

  return (
    <section className="border-b border-natural-beige/60 bg-warm-ivory py-12 sm:py-16">
      <Container>
        <MotionReveal>
          <div className="grid items-center gap-8 rounded-[2rem] border border-natural-beige/80 bg-white p-6 shadow-xs sm:p-9 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.18em] text-leaf-green uppercase">
                Flowering &amp; Harvesting
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-forest-green sm:text-3xl">
                {harvesting.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/85 sm:text-base">
                {harvesting.summary}
              </p>
              <ul className="mt-5 space-y-2.5">
                {harvesting.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-charcoal/90">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-leaf-green"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              <div className="rounded-2xl border border-light-green bg-light-green/35 p-5">
                <Clock className="h-6 w-6 text-forest-green" aria-hidden="true" />
                <p className="mt-3 text-xs font-semibold tracking-[0.14em] text-leaf-green uppercase">
                  Daily Time
                </p>
                <p className="mt-1.5 text-sm leading-relaxed font-medium text-dark-green">
                  {harvesting.dailyWorkNote}
                </p>
              </div>
              <div className="rounded-2xl border border-natural-beige bg-warm-ivory/75 p-5">
                <Calendar className="h-6 w-6 text-forest-green" aria-hidden="true" />
                <p className="mt-3 text-xs font-semibold tracking-[0.14em] text-leaf-green uppercase">
                  First Flowering
                </p>
                <p className="mt-1.5 text-sm leading-relaxed font-medium text-dark-green">
                  {harvesting.firstFloweringNote}
                </p>
              </div>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
