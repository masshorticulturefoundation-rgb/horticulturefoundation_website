import { useRef, useState, type ReactNode } from 'react';
import { useParams } from 'react-router-dom';
import {
  AnimatePresence,
  m,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowDown, ArrowLeft, ArrowRight, CheckCircle2, Play } from 'lucide-react';
import { projects } from '@/data/projects/projects';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { NotFoundPage } from '@/components/common/NotFoundPage';
import { SeoHead } from '@/components/common/SeoHead';
import { BannerMarquee } from '@/components/common/BannerMarquee';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { MaskedImage } from '@/components/motion/MaskedImage';
import { ParallaxImage } from '@/components/motion/ParallaxImage';
import { Button } from '@/components/ui/Button';
import { EASE_EDITORIAL } from '@/lib/motion';
import {
  buildCloudinarySrcSet,
  optimizeCloudinaryUrl,
} from '@/utils/cloudinary-url';

const heading = 'font-serif text-3xl leading-tight font-semibold sm:text-5xl';

/** A chapter of the story. Reports itself when it reaches the middle of the screen. */
function Chapter({
  id,
  onEnter,
  className,
  children,
}: {
  id: string;
  onEnter: (id: string) => void;
  className?: string;
  children: ReactNode;
}) {
  return (
    <m.section
      id={id}
      onViewportEnter={() => {
        onEnter(id);
      }}
      viewport={{ margin: '-45% 0px -45% 0px' }}
      className={`scroll-mt-24 py-14 sm:py-20 ${className ?? ''}`}
    >
      {children}
    </m.section>
  );
}

/** Photo and text share one row, so the section is only as tall as its content. */
function Story({ beats, images, title }: { beats: string[]; images: string[]; title: string }) {
  const [selected, setSelected] = useState(0);
  const reduce = useReducedMotion();
  const src = images[selected] ?? images[0];
  const [lead, ...rest] = beats;

  return (
    <div className={`grid gap-8 lg:gap-14 ${src ? 'lg:grid-cols-2' : ''}`}>
      {src && (
        <div className="min-w-0">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-dark-green lg:sticky lg:top-28 lg:aspect-auto lg:h-full lg:max-h-[calc(100svh-9rem)] lg:min-h-[30rem]">
            <AnimatePresence initial={false}>
              <m.img
                key={src}
                src={src}
                alt={title}
                initial={reduce ? false : { opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
            {images.length > 1 && (
              <div className="absolute inset-x-3 bottom-3 flex gap-2 overflow-x-auto p-1">
                {images.map((image, i) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => {
                      setSelected(i);
                    }}
                    aria-label={`Show photo ${String(i + 1)}`}
                    aria-pressed={image === src}
                    className={`h-12 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition hover:-translate-y-0.5 ${image === src ? 'border-white' : 'border-white/30 opacity-75 hover:opacity-100'}`}
                  >
                    <img src={image} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <m.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
        className="flex min-w-0 flex-col justify-center"
      >
        <h2 className={`${heading} text-forest-green`}>About This Project</h2>
        <p className="mt-5 font-serif text-xl leading-snug font-semibold text-forest-green sm:text-2xl">
          {lead}
        </p>
        {rest.length > 0 && (
          <div className="mt-6 space-y-3">
            {rest.map((paragraph) => (
              <p
                key={paragraph}
                className="rounded-2xl border border-natural-beige bg-white p-5 text-base leading-relaxed text-charcoal transition duration-300 hover:border-leaf-green hover:shadow-md"
              >
                {paragraph}
              </p>
            ))}
          </div>
        )}
      </m.div>
    </div>
  );
}

function Timeline({ items }: { items: string[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.55'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <ol ref={ref} className="relative space-y-4">
      <span aria-hidden="true" className="absolute top-0 bottom-0 left-4 w-px bg-white/15" />
      <m.span
        aria-hidden="true"
        style={{ scaleY }}
        className="absolute top-0 bottom-0 left-4 w-px origin-top bg-light-green"
      />
      {items.map((item, i) => (
        <m.li
          key={item}
          initial={{ opacity: 0.25, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ margin: '0px 0px -30% 0px' }}
          transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
          className="relative flex gap-3 sm:gap-5"
        >
          <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-light-green bg-dark-green text-xs font-semibold text-light-green">
            {i + 1}
          </span>
          <p className="flex-1 min-w-0 rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5 text-sm leading-relaxed transition-colors hover:bg-white/10 sm:text-base">
            {item}
          </p>
        </m.li>
      ))}
    </ol>
  );
}

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((item) => item.isPublished && item.slug === slug);
  const reduce = useReducedMotion();
  const [active, setActive] = useState('overview');
  const { scrollY, scrollYProgress } = useScroll();
  const heroY = useTransform(scrollY, [0, 800], [0, 200]);
  const heroScale = useTransform(scrollY, [0, 800], [1.05, 1.2]);
  const heroFade = useTransform(scrollY, [0, 600], [1, 0.2]);

  if (!project) {
    return (
      <NotFoundPage
        title="Project Not Found"
        message="The requested project could not be found or is not currently published."
        backTo="/projects"
        backLabel="Back to Our Projects"
      />
    );
  }

  const facts = [
    ['Crop', project.crop],
    ['Location', project.location],
    ['Target Beneficiaries', project.targetBeneficiaries],
    ['Category', project.category],
    ['Start Year', project.startYear],
    ['Status', project.status],
  ].filter(([, value]) => value !== undefined && value !== '');

  const objectives = project.objectives ?? [];
  const activities = project.activities ?? [];
  const support = project.beneficiarySupport ?? [];
  const outcomes = project.expectedOutcomes ?? [];
  const gallery = project.gallery ?? [];
  const [lead = project.description, ...paragraphs] = project.overview ?? [];

  const storyImages = [
    project.overviewImage,
    project.image,
    project.activitiesImage,
    project.supportImage,
    ...gallery,
  ].filter((src, i, all): src is string => Boolean(src) && all.indexOf(src) === i);

  const chapters = [
    { id: 'overview', label: 'Story', show: true },
    { id: 'objectives', label: 'Goals', show: objectives.length > 0 },
    { id: 'activities', label: 'Work', show: activities.length > 0 },
    { id: 'support', label: 'Impact', show: support.length + outcomes.length > 0 },
    { id: 'gallery', label: 'Photos', show: gallery.length > 0 },
  ].filter((c) => c.show);

  const lists = [
    {
      eyebrow: 'Beneficiary Support',
      title: 'Support for Your Success',
      items: support,
      tone: 'bg-white border border-natural-beige',
    },
    {
      eyebrow: 'Expected Outcomes',
      title: 'A Flourishing Future Together',
      items: outcomes,
      tone: 'bg-light-green/40',
    },
  ].filter((l) => l.items.length > 0);

  return (
    <>
      <SeoHead
        title={project.title}
        description={project.description}
        image={project.image || undefined}
      />
      <m.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-20 z-30 h-0.5 origin-left bg-light-green"
      />

      {/* Opening scene */}
      <section className="relative overflow-clip bg-dark-green py-8 text-white sm:py-12 lg:py-22">
        {project.image && (
          <m.img
            src={optimizeCloudinaryUrl(project.image, { width: 1600 })}
            srcSet={buildCloudinarySrcSet(project.image, [640, 1024, 1440, 1920])}
            sizes="100vw"
            alt=""
            style={reduce ? undefined : { y: heroY, scale: heroScale }}
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-green/90 via-dark-green/55 to-dark-green/25" />
        <Container className="relative z-10">
          <m.div style={reduce ? undefined : { opacity: heroFade }}>
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Projects', to: '/projects' },
                { label: project.title },
              ]}
            />
            <h1 className="mt-3 max-w-4xl overflow-hidden pb-1 font-serif text-2xl leading-[1.15] font-semibold break-words sm:text-4xl lg:text-5xl">
              <m.span
                initial={reduce ? false : { y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
                className="block"
              >
                {project.title}
              </m.span>
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href="#overview"
                className="inline-flex items-center gap-2 rounded-full bg-warm-ivory px-4 py-2 text-xs font-semibold text-dark-green hover:bg-light-green sm:px-5 sm:py-2.5 sm:text-sm"
              >
                Explore Project <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              {project.videoUrl && (
                <a
                  href={project.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 text-sm font-medium backdrop-blur-md hover:bg-white/15"
                >
                  <Play className="h-4 w-4 fill-white" aria-hidden="true" /> Watch Project Story
                </a>
              )}
              <Button
                as="link"
                to="/projects"
                variant="outline"
                size="sm"
                className="border-white/35 text-white hover:bg-white/15"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> All Projects
              </Button>
            </div>
          </m.div>
        </Container>
      </section>

      <BannerMarquee
        items={[
          project.category,
          project.crop,
          project.location,
          project.targetBeneficiaries,
        ]}
      />

      {/* Facts at a glance */}
      {facts.length > 0 && (
        <Container>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-b border-natural-beige py-8 md:grid-cols-3">
            {facts.map(([label, value], i) => (
              <MotionReveal key={label} delay={i * 0.06}>
                <dt className="text-sm text-charcoal/60">{label}</dt>
                <dd className="mt-1 font-serif text-base font-semibold break-words text-forest-green first-letter:uppercase sm:text-2xl">
                  {value}
                </dd>
              </MotionReveal>
            ))}
          </dl>
        </Container>
      )}

      <Chapter id="overview" onEnter={setActive}>
        <Container>
          <Story beats={[lead, ...paragraphs]} images={storyImages} title={project.title} />
        </Container>
      </Chapter>

      {objectives.length > 0 && (
        <Chapter id="objectives" onEnter={setActive} className="bg-white">
          <Container>
            <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-16">
              <div className="lg:sticky lg:top-28 lg:col-span-5">
                <h2 className={`${heading} text-forest-green`}>
                  Building a Greener and Prosperous Community
                </h2>
                <p className="mt-4 text-charcoal/80">
                  Focused horticultural goals designed to support participating households and
                  strengthen local livelihoods.
                </p>
                <div className="mt-5">
                  <Button as="link" to="/about" variant="secondary" size="sm">
                    Our Vision <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </div>
              <ol className="lg:col-span-7">
                {objectives.map((item, i) => (
                  <li
                    key={item}
                    style={{ top: `calc(6rem + ${String(Math.min(i, 5) * 0.75)}rem)` }}
                    className="sticky mb-5 last:mb-0"
                  >
                    <m.div
                      initial={reduce ? false : { y: 40, scale: 0.96 }}
                      whileInView={{ y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
                      className={`flex min-h-44 flex-col justify-between gap-6 rounded-3xl p-6 shadow-[0_-12px_32px_-16px_rgba(0,0,0,0.35)] sm:min-h-52 sm:p-9 ${
                        i % 2 === 0 ? 'bg-dark-green text-white' : 'bg-light-green text-dark-green'
                      }`}
                    >
                      <span className="font-serif text-2xl font-semibold sm:text-3xl">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <p className="text-lg leading-snug font-semibold text-pretty sm:text-2xl">
                        {item}
                      </p>
                    </m.div>
                  </li>
                ))}
              </ol>
            </div>
          </Container>
        </Chapter>
      )}

      {activities.length > 0 && (
        <Chapter id="activities" onEnter={setActive} className="bg-dark-green text-white">
          <Container>
            <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="lg:sticky lg:top-28">
                <h2 className={heading}>From Planting to Prosperity</h2>
                <p className="mt-4 text-warm-ivory/85">
                  Comprehensive guidance and field-level support at every stage of cultivation.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  {[project.activitiesBannerImage ?? project.image, project.activitiesImage].map(
                    (src, i) => (
                      <MaskedImage
                        key={i}
                        src={src}
                        alt="Field training and cultivation activities"
                        aspectClassName="aspect-[3/4] max-h-[45svh]"
                        className="rounded-2xl"
                        fallbackLabel="Field Activities"
                      />
                    ),
                  )}
                </div>
              </div>
              <Timeline items={activities} />
            </div>
          </Container>
        </Chapter>
      )}

      {lists.length > 0 && (
        <Chapter id="support" onEnter={setActive}>
          <Container>
            <ParallaxImage className="h-64 overflow-hidden rounded-[2rem] sm:h-96" offset={24}>
              <MaskedImage
                src={project.supportImage}
                alt={`${project.title} harvest and support`}
                aspectClassName="h-64 sm:h-96"
                fallbackLabel={project.crop ?? project.title}
              />
            </ParallaxImage>
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              {lists.map((list, i) => (
                <MotionReveal key={list.eyebrow} delay={i * 0.1}>
                  <div
                    className={`h-full rounded-[2rem] p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-10 ${list.tone}`}
                  >
                    <p className="font-serif italic text-leaf-green">{list.eyebrow}</p>
                    <h2 className="mt-1 font-serif text-2xl font-semibold text-forest-green sm:text-3xl">
                      {list.title}
                    </h2>
                    <ul className="mt-6 space-y-3">
                      {list.items.map((item) => (
                        <li key={item} className="flex gap-3 text-charcoal/85">
                          <CheckCircle2
                            className="mt-0.5 h-5 w-5 shrink-0 text-leaf-green"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </Container>
        </Chapter>
      )}

      {gallery.length > 0 && (
        <Chapter id="gallery" onEnter={setActive} className="bg-white">
          <Container>
            <h2 className={`${heading} text-forest-green`}>Project Photographs</h2>
            <div
              className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
              tabIndex={0}
              aria-label="Project photographs, scroll sideways"
            >
              {gallery.map((url, i) => (
                <div
                  key={`${url}-${String(i)}`}
                  className="w-[85%] shrink-0 snap-start sm:w-[55%] lg:w-[40%]"
                >
                  <MaskedImage
                    src={url}
                    alt={`${project.title} photograph ${String(i + 1)}`}
                    aspectClassName="aspect-[4/3]"
                    className="rounded-2xl"
                    imgClassName="transition-transform duration-700 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </Container>
        </Chapter>
      )}

      {/* Ending */}
      <section className="bg-dark-green pt-16 pb-28 text-center text-white sm:py-28">
        <Container>
          <MotionReveal direction="scale">
            <p className={`mx-auto max-w-3xl italic ${heading}`}>
              Let’s grow together for a greener, more prosperous community.
            </p>
            <div className="mt-8 flex justify-center">
              <Button
                as="link"
                to="/contact"
                variant="accent"
                size="lg"
                className="bg-warm-ivory text-dark-green hover:bg-light-green"
              >
                Get in Touch <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </MotionReveal>
        </Container>
      </section>

      {/* Chapter navigator */}
      <nav
        aria-label="Project chapters"
        className="sticky bottom-4 z-30 mx-auto -mt-16 mb-[max(1rem,env(safe-area-inset-bottom))] flex w-[calc(100%-1.5rem)] max-w-max overflow-x-auto rounded-full border border-white/20 bg-dark-green/85 p-1 shadow-xl backdrop-blur-md"
      >
        {chapters.map((c) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            aria-current={active === c.id ? 'true' : undefined}
            className={`relative flex min-h-11 flex-auto items-center justify-center rounded-full px-2.5 py-2 text-xs font-semibold sm:px-5 sm:text-sm ${active === c.id ? 'text-dark-green' : 'text-white/75 hover:text-white'}`}
          >
            {active === c.id && (
              <m.span
                layoutId="chapter-pill"
                className="absolute inset-0 rounded-full bg-light-green"
              />
            )}
            <span className="relative">{c.label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}