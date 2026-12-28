import { useRef, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import type { Project } from '@/types';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { EASE_EDITORIAL } from '@/lib/motion';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const tag = project.category ?? project.status;

  // Tilt and light follow a mouse only, so touch scrolling is unaffected.
  const move = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    const style = e.currentTarget.style;
    style.setProperty('--x', `${String(x * 100)}%`);
    style.setProperty('--y', `${String(y * 100)}%`);
    style.setProperty('--rx', `${String((0.5 - y) * 6)}deg`);
    style.setProperty('--ry', `${String((x - 0.5) * 6)}deg`);
  };

  const reset = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.removeProperty('--rx');
    e.currentTarget.style.removeProperty('--ry');
  };

  return (
    <m.article
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
      className="h-full [perspective:1000px]"
    >
      <div
        onPointerMove={move}
        onPointerLeave={reset}
        className="group relative h-full min-h-[28rem] overflow-hidden rounded-[2rem] bg-dark-green text-white shadow-md transition-[transform,box-shadow] duration-300 ease-out [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] hover:shadow-2xl sm:min-h-[32rem]"
      >
        <m.div
          style={reduce ? undefined : { y: imageY }}
          className="absolute inset-x-0 -inset-y-[8%]"
        >
          <OptimizedImage
            src={project.image}
            alt=""
            aspectClassName="h-full"
            imgClassName="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110 motion-reduce:transition-none"
            fallbackLabel={project.title}
          />
        </m.div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark-green via-dark-green/70 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(320px_circle_at_var(--x,50%)_var(--y,50%),rgba(255,255,255,0.18),transparent_65%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {tag && (
          <span className="absolute top-4 left-4 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-dark-green capitalize">
            {tag}
          </span>
        )}
        <span
          aria-hidden="true"
          className="absolute top-4 right-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-dark-green/50 backdrop-blur-md transition-all duration-500 group-hover:rotate-45 group-hover:bg-light-green group-hover:text-dark-green"
        >
          <ArrowUpRight className="h-5 w-5" />
        </span>

        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
          {project.location && (
            <p className="mb-2 flex items-center gap-1.5 text-sm font-medium text-light-green">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              {project.location}
            </p>
          )}
          <h3 className="font-serif text-2xl leading-tight font-semibold break-words sm:text-3xl">
            {project.title}
          </h3>

          {/* Always shown on touch; opens on hover or keyboard focus with a mouse */}
          <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:group-focus-within:grid-rows-[1fr] [@media(hover:hover)]:group-hover:grid-rows-[1fr]">
            <div className="overflow-hidden">
              <p className="line-clamp-3 pt-3 text-sm leading-relaxed text-white/90">
                {project.description}
              </p>
            </div>
          </div>

          <div className="mt-5 h-px bg-white/25">
            <div className="h-full origin-left scale-x-[0.15] bg-light-green transition-transform duration-700 group-focus-within:scale-x-100 group-hover:scale-x-100" />
          </div>
          <p aria-hidden="true" className="mt-3 text-sm font-semibold">
            Explore Project
          </p>
        </div>
        {/* One link over the whole card: every area is clickable, with a single tab stop */}
        <Link
          to={`/projects/${project.slug}`}
          aria-label={`Explore ${project.title}`}
          className="absolute inset-0 z-10 rounded-[2rem] focus-visible:ring-4 focus-visible:ring-light-green focus-visible:outline-none focus-visible:ring-inset"
        />
      </div>
    </m.article>
  );
}