import { useState, type PointerEvent } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { CheckCircle2, Handshake, Sparkles } from 'lucide-react';
import type { Project } from '@/types';
import { MaskedImage } from '@/components/motion/MaskedImage';
import { ParallaxImage } from '@/components/motion/ParallaxImage';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '@/lib/motion';
import { cn } from '@/utils/cn';

interface ImpactList {
  id: 'support' | 'outcomes';
  eyebrow: string;
  title: string;
  items: string[];
  tone: 'light' | 'dark';
}

function trackSpotlight(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse') return;
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--sx', `${String(e.clientX - rect.left)}px`);
  e.currentTarget.style.setProperty('--sy', `${String(e.clientY - rect.top)}px`);
}

function ImpactPanel({ list }: { list: ImpactList }) {
  const reduce = useReducedMotion();
  const isDark = list.tone === 'dark';
  const Icon = isDark ? Sparkles : Handshake;

  return (
    <div
      onPointerMove={reduce ? undefined : trackSpotlight}
      className={cn(
        'relative flex h-full flex-col overflow-hidden rounded-[2rem] p-6 transition-shadow duration-300 hover:shadow-xl sm:p-9 lg:p-10',
        isDark
          ? 'bg-dark-green bg-[radial-gradient(460px_circle_at_var(--sx,80%)_var(--sy,15%),rgba(220,236,185,0.18),transparent_65%)] text-white shadow-md'
          : 'border border-natural-beige/80 bg-white bg-[radial-gradient(460px_circle_at_var(--sx,20%)_var(--sy,15%),rgba(102,132,92,0.12),transparent_65%)] text-charcoal shadow-sm',
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p
            className={cn(
              'font-serif text-sm italic sm:text-base',
              isDark ? 'text-light-green' : 'text-leaf-green',
            )}
          >
            {list.eyebrow}
          </p>
          <h2
            className={cn(
              'mt-1 font-serif text-2xl leading-tight font-semibold sm:text-3xl',
              isDark ? 'text-white' : 'text-forest-green',
            )}
          >
            {list.title}
          </h2>
        </div>

        <span
          className={cn(
            'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl',
            isDark
              ? 'bg-white/10 text-light-green ring-1 ring-white/15'
              : 'bg-light-green/55 text-forest-green ring-1 ring-forest-green/10',
          )}
          aria-hidden="true"
        >
          <Icon className="h-5 w-5" />
        </span>
      </div>

      <ul
        className={cn(
          'mt-7 divide-y',
          isDark ? 'divide-white/12' : 'divide-natural-beige/70',
        )}
      >
        {list.items.map((item, idx) => (
          <m.li
            key={item}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: 0.45,
              delay: idx * 0.05,
              ease: EASE_EDITORIAL,
            }}
            className="group relative flex items-start gap-3.5 py-3.5 transition-transform duration-300 first:pt-0 last:pb-0 hover:translate-x-1"
          >
            <span
              className={cn(
                'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors duration-300',
                isDark
                  ? 'bg-light-green/15 text-light-green group-hover:bg-light-green group-hover:text-dark-green'
                  : 'bg-light-green/50 text-forest-green group-hover:bg-forest-green group-hover:text-white',
              )}
              aria-hidden="true"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
            </span>
            <span
              className={cn(
                'flex-1 text-sm leading-relaxed sm:text-[15px]',
                isDark ? 'text-warm-ivory/90' : 'text-charcoal/85',
              )}
            >
              {item}
            </span>
            <span
              className={cn(
                'hidden shrink-0 font-serif text-xs tabular-nums transition-opacity duration-300 sm:block',
                isDark
                  ? 'text-light-green/45 group-hover:text-light-green'
                  : 'text-leaf-green/50 group-hover:text-forest-green',
              )}
              aria-hidden="true"
            >
              {String(idx + 1).padStart(2, '0')}
            </span>
          </m.li>
        ))}
      </ul>
    </div>
  );
}

interface ProjectImpactSectionProps {
  project: Project;
}

export function ProjectImpactSection({ project }: ProjectImpactSectionProps) {
  const support = project.beneficiarySupport ?? [];
  const outcomes = project.expectedOutcomes ?? [];
  const reduce = useReducedMotion();

  const lists: ImpactList[] = [
    ...(support.length > 0
      ? [
          {
            id: 'support' as const,
            eyebrow: 'Beneficiary Support',
            title: 'Support for Your Success',
            items: support,
            tone: 'light' as const,
          },
        ]
      : []),
    ...(outcomes.length > 0
      ? [
          {
            id: 'outcomes' as const,
            eyebrow: 'Expected Outcomes',
            title: 'A Flourishing Future Together',
            items: outcomes,
            tone: 'dark' as const,
          },
        ]
      : []),
  ];

  const [activeTab, setActiveTab] = useState<'support' | 'outcomes'>(
    lists[0]?.id ?? 'support',
  );
  const activeList = lists.find((l) => l.id === activeTab) ?? lists[0];

  if (lists.length === 0) return null;

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Cinematic visual anchor with floating editorial title */}
      <MotionReveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-dark-green shadow-lg">
          <ParallaxImage
            className="h-64 w-full sm:h-80 lg:h-[26rem]"
            offset={26}
          >
            <MaskedImage
              src={project.supportImage}
              alt={`${project.title} harvest and support`}
              aspectClassName="h-64 sm:h-80 lg:h-[26rem]"
              fallbackLabel={project.crop ?? project.title}
              width={1400}
              sizes="100vw"
            />
          </ParallaxImage>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark-green/85 via-dark-green/25 to-transparent"
          />

          <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-3 p-6 text-white sm:flex-row sm:items-end sm:p-9 lg:p-11">
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-dark-green/50 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-light-green uppercase backdrop-blur-xs">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Project Impact
              </p>
              <h2 className="mt-3 font-serif text-2xl leading-tight font-semibold text-white sm:text-3xl lg:text-4xl">
                Growing Support. Lasting Outcomes.
              </h2>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-warm-ivory/90 sm:text-sm">
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-xs">
                {String(support.length)} Support Pillars
              </span>
              <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-xs">
                {String(outcomes.length)} Key Outcomes
              </span>
            </div>
          </div>
        </div>
      </MotionReveal>

      {/* Mobile/Tablet: Interactive Segmented Switcher */}
      {lists.length > 1 && (
        <div className="lg:hidden">
          <div
            role="tablist"
            aria-label="Project impact details"
            className="inline-flex w-full rounded-full border border-natural-beige/80 bg-white p-1 shadow-xs"
          >
            {lists.map((list) => {
              const selected = list.id === activeTab;
              return (
                <button
                  key={list.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveTab(list.id);
                  }}
                  className={cn(
                    'relative flex-1 cursor-pointer rounded-full px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm',
                    selected ? 'text-white' : 'text-forest-green',
                  )}
                >
                  {selected && (
                    <m.span
                      layoutId="impact-mobile-tab"
                      transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                      className="absolute inset-0 rounded-full bg-dark-green"
                    />
                  )}
                  <span className="relative z-10">{list.eyebrow}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={activeList.id}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              >
                <ImpactPanel list={activeList} />
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Desktop (and single-list fallback): High-Contrast Editorial Dual Split */}
      <div
        className={cn(
          lists.length > 1 ? 'hidden lg:grid lg:grid-cols-2 lg:gap-7' : 'grid',
        )}
      >
        {lists.map((list, i) => (
          <MotionReveal key={list.id} delay={i * 0.1}>
            <ImpactPanel list={list} />
          </MotionReveal>
        ))}
      </div>
    </div>
  );
}
