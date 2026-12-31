import {
  ArrowRight,
  Flower2,
  Handshake,
  Info,
  Maximize2,
  Sprout,
  Users,
} from 'lucide-react';
import type {
  Project,
  ProjectSnapshotBlock,
  ProjectSnapshotHighlight,
} from '@/types';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { cn } from '@/utils/cn';

const highlightIcons: Record<ProjectSnapshotHighlight['iconName'], typeof Sprout> = {
  maximize: Maximize2,
  sprout: Sprout,
  users: Users,
  handshake: Handshake,
};

const blockIcons: Record<ProjectSnapshotBlock['iconName'], typeof Info> = {
  info: Info,
  flower: Flower2,
  users: Users,
  handshake: Handshake,
};

interface ProjectOverviewSnapshotProps {
  project: Project;
}

export function ProjectOverviewSnapshot({
  project,
}: ProjectOverviewSnapshotProps) {
  const snapshot = project.snapshot;
  if (!snapshot) return null;

  const showcaseImage = project.overviewImage || project.image;

  return (
    <div className="space-y-8 sm:space-y-12">
      {/* 1. Project Snapshot: Intro + 4 Key Fact Cards beside the photo */}
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <MotionReveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-forest-green/20 bg-white px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-forest-green uppercase">
              <Sprout className="h-3.5 w-3.5 text-leaf-green" aria-hidden="true" />
              Project Snapshot
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-tight font-semibold text-forest-green sm:text-4xl lg:text-[2.75rem]">
              {snapshot.heading}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-charcoal/80 sm:text-lg">
              {snapshot.summary}
            </p>
          </MotionReveal>

          {/* 4 Visually Distinct Key Detail Cards */}
          <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
            {snapshot.highlights.map((item, idx) => {
              const Icon = highlightIcons[item.iconName];
              const isAccent = idx === 0 || idx === 3;
              return (
                <MotionReveal key={item.label} delay={idx * 0.06}>
                  <div
                    className={cn(
                      'group flex h-full items-start gap-3.5 rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-5',
                      isAccent
                        ? 'border-light-green bg-light-green/35 hover:border-forest-green/30'
                        : 'border-natural-beige/80 bg-white hover:border-leaf-green/60',
                    )}
                  >
                    <span
                      className={cn(
                        'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-300',
                        isAccent
                          ? 'bg-forest-green text-white group-hover:bg-dark-green'
                          : 'bg-light-green/60 text-forest-green group-hover:bg-forest-green group-hover:text-white',
                      )}
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold tracking-[0.14em] text-charcoal/60 uppercase">
                        {item.label}
                      </p>
                      <p className="mt-1 font-serif text-base leading-snug font-semibold text-forest-green sm:text-lg">
                        {item.value}
                      </p>
                    </div>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>

        {/* High-quality Jasmine Image */}
        <MotionReveal direction="right" delay={0.1} className="lg:col-span-5">
          <div className="overflow-hidden rounded-[2rem] border border-natural-beige/70 bg-white p-2 shadow-sm">
            <OptimizedImage
              src={showcaseImage}
              alt={`${project.crop ?? project.title} cultivation`}
              aspectClassName="aspect-[4/3] lg:aspect-[4/5]"
              className="rounded-[1.5rem]"
              imgClassName="transition-transform duration-700 hover:scale-105"
              width={1000}
              sizes="(min-width: 1024px) 40vw, 100vw"
              fallbackLabel={project.crop ?? project.title}
            />
          </div>
        </MotionReveal>
      </div>

      {/* 2. Simple Q&A Blocks — Easy to Scan in Seconds */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {snapshot.blocks.map((block, idx) => {
          const Icon = blockIcons[block.iconName];
          return (
            <MotionReveal key={block.question} delay={idx * 0.06}>
              <article className="group flex h-full flex-col rounded-2xl border border-natural-beige/80 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-forest-green/35 hover:shadow-md sm:p-6">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-warm-ivory text-forest-green ring-1 ring-natural-beige/70 transition-colors duration-300 group-hover:bg-forest-green group-hover:text-white group-hover:ring-forest-green"
                  aria-hidden="true"
                >
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <h3 className="mt-4 font-serif text-lg font-semibold text-forest-green">
                  {block.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                  {block.answer}
                </p>
              </article>
            </MotionReveal>
          );
        })}
      </div>

      {/* 3. How Does It Work? — Simple 4-Step Visual Process */}
      <MotionReveal>
        <div className="rounded-[2rem] bg-dark-green p-6 text-white shadow-sm sm:p-9 lg:p-10">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h3 className="font-serif text-2xl font-semibold text-white sm:text-3xl">
              {snapshot.processHeading}
            </h3>
            <p className="text-xs font-medium tracking-[0.14em] text-light-green/85 uppercase">
              4 Simple Steps
            </p>
          </div>

          <ol className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {snapshot.steps.map((step, idx) => {
              const isLast = idx === snapshot.steps.length - 1;
              return (
                <li
                  key={step.title}
                  className="group relative flex flex-col rounded-2xl border border-white/12 bg-white/5 p-5 transition-colors duration-300 hover:border-light-green/40 hover:bg-white/10"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-light-green text-sm font-semibold text-dark-green">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {!isLast && (
                      <ArrowRight
                        className="hidden h-4 w-4 text-light-green/70 transition-transform duration-300 group-hover:translate-x-1 lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h4 className="mt-4 font-serif text-lg font-semibold text-white">
                    {step.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-warm-ivory/80">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </MotionReveal>
    </div>
  );
}
