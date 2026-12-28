import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, Flower2, FolderKanban, MapPin, Users } from 'lucide-react';
import { projects } from '@/data/projects/projects';
import { siteImages } from '@/config/images';
import { PageBanner } from '@/components/layout/PageBanner';
import { SeoHead } from '@/components/common/SeoHead';
import { Container } from '@/components/layout/Container';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { Button } from '@/components/ui/Button';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '@/lib/motion';

type Project = (typeof projects)[number];

/* Card with a soft scroll drift, hover zoom and short key facts */
function ProjectTile({ project, index, wide }: { project: Project; index: number; wide: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  const facts = [
    { icon: Flower2, label: 'Crop', text: project.crop },
    { icon: MapPin, label: 'Location', text: project.location },
    { icon: Users, label: 'Beneficiaries', text: project.targetBeneficiaries },
  ];

  return (
    <m.article
      initial={reduce ? false : index === 0 ? { opacity: 1, y: 14 } : { opacity: 0, y: 24 }}
      animate={index === 0 ? { opacity: 1, y: 0 } : undefined}
      whileInView={index === 0 ? undefined : { opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
      className={wide ? 'md:col-span-2' : ''}
    >
      <Link
        to={`/projects/${project.slug}`}
        className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-natural-beige/70 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-forest-green motion-reduce:hover:translate-y-0 ${
          wide ? 'lg:grid lg:grid-cols-2' : ''
        }`}
      >
        <div ref={ref} className="relative overflow-hidden">
          <m.div style={{ y: reduce ? 0 : y, scale: 1.1 }} className="h-full">
            <OptimizedImage
              src={project.image}
              alt={project.title}
              aspectClassName="aspect-[4/3] h-full"
              imgClassName="h-full object-cover transition-transform duration-700 group-hover:scale-105"
              priority={index === 0}
              fallbackLabel={project.title}
            />
          </m.div>
          {project.category && (
            <span className="absolute top-4 left-4 rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold text-forest-green backdrop-blur">
              {project.category}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <h2 className="font-serif text-2xl font-semibold text-forest-green">{project.title}</h2>
            <span
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-forest-green/30 text-forest-green transition-all duration-500 group-hover:rotate-45 group-hover:bg-dark-green group-hover:text-white"
            >
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </div>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-charcoal/75">{project.description}</p>

          <dl className="mt-6 space-y-3 border-t border-natural-beige/70 pt-5">
            {facts.map(({ icon: Icon, label, text }) =>
              text ? (
                <div key={label} className="flex items-start gap-3 text-sm">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-leaf-green" aria-hidden="true" />
                  <dt className="w-24 shrink-0 text-charcoal/60 sm:w-28">{label}</dt>
                  <dd className="min-w-0 break-words font-medium text-charcoal">{text}</dd>
                </div>
              ) : null,
            )}
          </dl>
        </div>
      </Link>
    </m.article>
  );
}

export function ProjectsPage() {
  const published = projects.filter((project) => project.isPublished);
  const categories = [
    ...new Set(
      published
        .map((p) => p.category)
        .filter((cat): cat is string => Boolean(cat)),
    ),
  ];
  const [filter, setFilter] = useState('All');
  const visible = filter === 'All' ? published : published.filter((p) => p.category === filter);
  const marqueeItems =
    published.length > 0
      ? published.flatMap((p) => [p.title, p.category, p.crop, p.location].filter(Boolean))
      : ['Horticulture Development', 'Community Initiatives', 'Farmer Support'];

  return (
    <>
      <SeoHead
        title="Our Projects"
        description="Verified horticultural and community development initiatives by Mass Horticulture Foundation."
      />
      <PageBanner
        title="Diverse Agricultural Initiatives for a Better Tomorrow"
        backgroundImage={siteImages.projectsBanner}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Projects' }]}
        marqueeItems={marqueeItems}
      />

      <section className="bg-warm-ivory py-14 sm:py-20">
        <Container>
          <MotionReveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-forest-green sm:text-4xl">Our Projects</h2>
              <p className="mt-2 text-sm text-charcoal/70">Verified horticulture and community initiatives.</p>
            </div>
            {categories.length > 1 && (
              <div className="flex flex-wrap gap-2">
                {['All', ...categories].map((category) => (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={filter === category}
                    onClick={() => {
                      setFilter(category);
                    }}
                    className={`cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-forest-green ${
                      filter === category ? 'bg-dark-green text-white' : 'bg-white text-forest-green hover:bg-light-green/40'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}
          </MotionReveal>

          {published.length === 0 ? (
            <div className="mt-10 rounded-3xl bg-white p-10 text-center">
              <FolderKanban className="mx-auto h-10 w-10 text-leaf-green" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-2xl font-semibold text-forest-green">Projects Coming Soon</h3>
              <p className="mt-2 text-sm text-charcoal/80">
                Verified project profiles are currently being compiled and will be published here once approved.
              </p>
              <div className="mt-6">
                <Button as="link" to="/contact" variant="primary" size="md">Contact Us for Details</Button>
              </div>
            </div>
          ) : (
            <div key={filter} className="mt-10 grid gap-6 md:grid-cols-2">
              {visible.map((project, index) => (
                <ProjectTile
                  key={project.id}
                  project={project}
                  index={index}
                  wide={index === 0 && visible.length % 2 === 1}
                />
              ))}
            </div>
          )}

          {published.length > 0 && (
            <MotionReveal className="mt-14 flex flex-col gap-6 rounded-3xl bg-dark-green p-7 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="font-serif text-2xl font-semibold">Interested in Our Community Initiatives?</h2>
                <p className="mt-2 text-sm text-white/80">Meet our farming groups or talk to our team.</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <Button as="link" to="/groups" variant="accent" size="md">View Community Groups</Button>
                <Button
                  as="link"
                  to="/contact"
                  variant="outline"
                  size="md"
                  className="border-white/45 text-white hover:border-white hover:bg-white/10"
                >
                  Get in Touch
                </Button>
              </div>
            </MotionReveal>
          )}
        </Container>
      </section>
    </>
  );
}