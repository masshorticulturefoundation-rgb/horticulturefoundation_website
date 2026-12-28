import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { m, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import {
  Award, BookOpen, Briefcase, Building2, FileText, HeartHandshake,
  Landmark, ShoppingBag, Sprout, Trees, Users,
} from 'lucide-react';
import { aboutContent } from '@/data/about/about-content';
import type { AboutObjective } from '@/types';
import { Container } from '@/components/layout/Container';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '@/lib/motion';

const objectiveIconMap: Record<AboutObjective['iconName'], typeof Users> = {
  users: Users,
  sprout: Sprout,
  'shopping-bag': ShoppingBag,
  'book-open': BookOpen,
  briefcase: Briefcase,
  landmark: Landmark,
  'building-2': Building2,
  award: Award,
  trees: Trees,
  'heart-handshake': HeartHandshake,
  'file-text': FileText,
};

/* 1. Objectives: vertical scrolling moves a staggered gallery sideways */
function ObjectivesGallery() {
  const { objectivesSection } = aboutContent;
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [distance, setDistance] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const measure = () => setDistance(Math.max(0, track.scrollWidth - viewport.clientWidth));
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    measure();
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  return (
    <section
      id="objectives"
      ref={sectionRef}
      className="relative bg-dark-green text-white"
      style={{ height: reduce ? 'auto' : `calc(100svh + ${distance}px)` }}
    >
      <div
        className={reduce ? 'py-14' : 'sticky top-0 flex h-svh flex-col justify-center overflow-hidden'}
      >
        <Container>
          <h2 className="max-w-2xl font-serif text-2xl leading-tight font-semibold sm:text-4xl">
            {objectivesSection.heading}
          </h2>
          <div ref={viewportRef} className={`mt-6 ${reduce ? 'overflow-x-auto' : ''}`}>
            <m.ul ref={trackRef} style={{ x: reduce ? 0 : x }} className="flex w-max gap-4 pb-10">
              {objectivesSection.items.map((item, i) => {
                const Icon = objectiveIconMap[item.iconName];
                return (
                  <li key={item.id} className={`w-64 shrink-0 sm:w-72 ${i % 2 ? 'pt-10' : ''}`}>
                    <m.div
                      whileHover={reduce ? undefined : { y: -10, rotate: i % 2 ? 2 : -2 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                      className="group relative h-full min-h-60 overflow-hidden rounded-3xl bg-white p-6 text-forest-green"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -top-10 -right-10 h-24 w-24 rounded-full bg-warm-ivory transition-transform duration-700 ease-out group-hover:scale-[6]"
                      />
                      <Icon className="relative h-8 w-8 transition-transform duration-500 group-hover:scale-125" aria-hidden="true" />
                      <h3 className="relative mt-8 font-serif text-lg font-semibold">{item.title}</h3>
                      <p className="relative mt-2 text-sm leading-relaxed text-charcoal/80">{item.description}</p>
                    </m.div>
                  </li>
                );
              })}
            </m.ul>
          </div>
          {!reduce && (
            <div aria-hidden="true" className="h-1 overflow-hidden rounded-full bg-white/20">
              <m.div style={{ scaleX: scrollYProgress }} className="h-full origin-left bg-white" />
            </div>
          )}
        </Container>
      </div>
    </section>
  );
}

/* 2. Focus areas: cards that tilt toward the cursor */
function tilt(e: PointerEvent<HTMLDivElement>) {
  if (e.pointerType !== 'mouse') return;
  const r = e.currentTarget.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width - 0.5;
  const py = (e.clientY - r.top) / r.height - 0.5;
  e.currentTarget.style.transform = `perspective(700px) rotateX(${-py * 12}deg) rotateY(${px * 12}deg) scale(1.03)`;
}

function FocusAreas() {
  const { focusAreasSection } = aboutContent;
  const reduce = useReducedMotion();
  return (
    <section id="focus-areas" className="overflow-x-clip bg-white py-14">
      <Container>
        <h2 className="font-serif text-2xl font-semibold text-forest-green sm:text-3xl">{focusAreasSection.heading}</h2>
        <p className="mt-2 text-sm text-charcoal/75">{focusAreasSection.subtitle}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {focusAreasSection.items.map((item, i) => (
            <m.div
              key={item.id}
              initial={reduce ? false : { opacity: 0, x: i % 2 ? 60 : -60, rotate: i % 2 ? 5 : -5 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.7, delay: (i % 4) * 0.08, ease: EASE_EDITORIAL }}
              className={i % 2 ? 'lg:mt-6' : ''}
            >
              <div
                onPointerMove={reduce ? undefined : tilt}
                onPointerLeave={(e) => (e.currentTarget.style.transform = '')}
                className="group h-full rounded-2xl bg-warm-ivory p-5 text-forest-green transition-[transform,background-color,color] duration-200 hover:bg-dark-green hover:text-white"
              >
                <h3 className="font-serif text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/80 group-hover:text-white/85">{item.description}</p>
              </div>
            </m.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* 3. Approach: cards pile up as you scroll */
type Stage = (typeof aboutContent.approachSection.stages)[number];

function StackCard({ stage, index, total, progress }: {
  stage: Stage; index: number; total: number; progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.04]);
  return (
    <li className="sticky mb-6 last:mb-0" style={{ top: `${6 + index}rem` }}>
      <m.div
        style={{ scale: reduce ? 1 : scale }}
        className="min-h-52 origin-top rounded-3xl border border-natural-beige bg-white p-7 shadow-lg"
      >
        <span aria-hidden="true" className="font-serif text-5xl font-semibold text-leaf-green">{stage.stage}</span>
        <h3 className="mt-3 font-serif text-xl font-semibold text-forest-green">{stage.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-charcoal/80">{stage.description}</p>
      </m.div>
    </li>
  );
}

function Approach() {
  const { approachSection } = aboutContent;
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 25%', 'end 75%'] });
  return (
    <section id="approach" className="bg-warm-ivory py-14">
      <Container>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="self-start lg:sticky lg:top-24">
            <h2 className="font-serif text-3xl font-semibold text-forest-green sm:text-5xl">{approachSection.heading}</h2>
            <p className="mt-4 max-w-md text-sm text-charcoal/75">{approachSection.disclaimer}</p>
          </div>
          <ol ref={listRef}>
            {approachSection.stages.map((stage, i) => (
              <StackCard key={stage.stage} stage={stage} index={i} total={approachSection.stages.length} progress={scrollYProgress} />
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/* 4. Who we support: two ribbons that slide in opposite directions with scroll */
function Community() {
  const { whoWeSupport } = aboutContent;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const left = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const right = useTransform(scrollYProgress, [0, 1], ['-30%', '0%']);
  const loop = [...whoWeSupport.groups, ...whoWeSupport.groups, ...whoWeSupport.groups];

  return (
    <section id="community" ref={ref} className="overflow-x-clip bg-white py-14">
      <Container>
        <h2 className="font-serif text-2xl font-semibold text-forest-green sm:text-3xl">{whoWeSupport.heading}</h2>
        <ul className="sr-only">
          {whoWeSupport.groups.map((group) => <li key={group}>{group}</li>)}
        </ul>
      </Container>

      <div aria-hidden="true" className="my-8 -rotate-2 space-y-3">
        {[left, right].map((x, row) => (
          <m.div key={row} style={{ x: reduce ? 0 : x }} className={`flex gap-3 ${reduce ? 'flex-wrap px-4' : 'w-max'}`}>
            {(reduce ? (row ? [] : whoWeSupport.groups) : loop).map((group, i) => (
              <span
                key={i}
                className={`rounded-full px-6 py-3 font-serif text-lg whitespace-nowrap transition-transform duration-300 hover:scale-110 ${
                  row ? 'bg-warm-ivory text-forest-green' : 'bg-dark-green text-white'
                }`}
              >
                {group}
              </span>
            ))}
          </m.div>
        ))}
      </div>

      <Container>
        <p className="max-w-2xl text-sm leading-relaxed text-charcoal/75">{whoWeSupport.nonDiscriminationStatement}</p>
      </Container>
    </section>
  );
}

export function AboutObjectivesAndApproach() {
  return (
    <>
      <ObjectivesGallery />
      <FocusAreas />
      <Approach />
      <Community />
    </>
  );
}