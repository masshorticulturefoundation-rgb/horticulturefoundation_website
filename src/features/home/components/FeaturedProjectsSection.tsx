import { useRef, useState, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowRight, ArrowUpRight, Flower2 } from 'lucide-react';
import { projects } from '@/data/projects/projects';
import { homeContent } from '@/data/home/home-content';
import { Container } from '@/components/layout/Container';
import { EASE_EDITORIAL } from '@/lib/motion';
import { optimizeCloudinaryUrl } from '@/utils/cloudinary-url';
import { cn } from '@/utils/cn';
import type { Project } from '@/types';

/** One large image at a time. Extra projects become a quiet index underneath. */
function Showcase({ list }: { list: Project[] }) {
  const reduce = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const project = list[activeIndex] ?? list[0];

  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 300, damping: 28 });
  const y = useSpring(my, { stiffness: 300, damping: 28 });

  const follow = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - box.left - 48);
    my.set(e.clientY - box.top - 48);
    setHovering(true);
  };

  return (
    <>
      <div ref={stageRef}>
        <Link
          to={`/projects/${project.slug}`}
          onPointerMove={follow}
          onPointerLeave={() => {
            setHovering(false);
          }}
          className="group relative block h-[62svh] min-h-96 overflow-hidden rounded-3xl bg-forest-green lg:h-[74svh]"
        >
          <m.div
            style={reduce ? undefined : { y: imageY }}
            className="absolute -inset-y-[10%] inset-x-0"
          >
            <AnimatePresence initial={false}>
              {project.image && (
                <m.img
                  key={project.id}
                  src={optimizeCloudinaryUrl(project.image, { width: 1400 })}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  initial={{ opacity: 0, scale: reduce ? 1 : 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
            </AnimatePresence>
          </m.div>
          <span className="absolute inset-0 bg-gradient-to-t from-dark-green/90 via-dark-green/10 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-10">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                {(project.tag || project.crop) && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-light-green/45 bg-dark-green/75 px-3.5 py-1 text-xs font-semibold tracking-wide text-light-green backdrop-blur-xs transition-colors group-hover:bg-light-green group-hover:text-dark-green sm:text-sm">
                    <Flower2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{project.tag ?? project.crop}</span>
                  </span>
                )}
                <p className="font-serif text-base italic text-light-green sm:text-lg">
                  {[project.category, project.location].filter(Boolean).join(', ')}
                </p>
              </div>
              <h3 className="mt-2 overflow-hidden pb-2 font-serif text-3xl leading-[1.05] font-semibold break-words sm:text-5xl lg:text-7xl">
                <m.span
                  key={project.id}
                  initial={reduce ? false : { y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
                  className="block"
                >
                  {project.title}
                </m.span>
              </h3>
            </div>
            {/* Touch screens have no cursor bubble, so keep a visible arrow */}
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/40 transition-colors group-hover:bg-white group-hover:text-dark-green">
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>

          {!reduce && (
            <m.span
              aria-hidden="true"
              style={{ x, y }}
              initial={false}
              animate={{ scale: hovering ? 1 : 0 }}
              className="pointer-events-none absolute top-0 left-0 hidden h-24 w-24 items-center justify-center rounded-full bg-light-green text-sm font-semibold text-dark-green lg:flex"
            >
              View
            </m.span>
          )}
        </Link>
      </div>

      {list.length > 1 && (
        <div className="mt-5 flex gap-6 overflow-x-auto pb-1 [scrollbar-width:none]">
          {list.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={i === activeIndex}
              onClick={() => {
                setActiveIndex(i);
              }}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') setActiveIndex(i);
              }}
              className={cn(
                'relative min-w-40 flex-1 border-t border-white/20 pt-3 text-left font-serif text-base transition-colors',
                i === activeIndex ? 'text-white' : 'text-white/50 hover:text-white',
              )}
            >
              {i === activeIndex && (
                <m.span
                  layoutId="featured-line"
                  className="absolute inset-x-0 -top-px h-0.5 bg-light-green"
                />
              )}
              {item.title}
            </button>
          ))}
        </div>
      )}
    </>
  );
}

export function FeaturedProjectsSection() {
  const { featuredProjects } = homeContent;
  const published = projects.filter((p) => p.isPublished);
  const highlighted = published.filter((p) => p.featured);
  const list = highlighted.length > 0 ? highlighted : published.slice(0, 4);

  return (
    <section className="overflow-clip bg-dark-green py-12 text-white sm:py-16">
      <Container>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-serif text-3xl font-semibold sm:text-5xl">
            {featuredProjects.title}
          </h2>
          {published.length > 0 && (
            <Link
              to={featuredProjects.ctaTo}
              className="group inline-flex items-center gap-2 border-b border-white/40 pb-1 text-sm font-semibold transition-colors hover:border-light-green hover:text-light-green"
            >
              {featuredProjects.ctaLabel}
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          )}
        </div>

        {list.length > 0 ? (
          <Showcase list={list} />
        ) : (
          <p className="max-w-xl text-warm-ivory/85">
            {featuredProjects.emptyMessage}{' '}
            <Link to="/contact" className="underline hover:text-light-green">
              Enquire About Initiatives
            </Link>
          </p>
        )}
      </Container>
    </section>
  );
}