import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { useParams } from 'react-router-dom';
import {
  m,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowDown, ArrowLeft, ArrowRight, Play } from 'lucide-react';
import { projects } from '@/data/projects/projects';
import { Container } from '@/components/layout/Container';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { NotFoundPage } from '@/components/common/NotFoundPage';
import { SeoHead } from '@/components/common/SeoHead';
import { BannerMarquee } from '@/components/common/BannerMarquee';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { MaskedImage } from '@/components/motion/MaskedImage';
import { Button } from '@/components/ui/Button';
import { ProjectAbout, ProjectFacts } from '@/features/projects/components/ProjectFacts';
import { ProjectImpactSection } from '@/features/projects/components/ProjectImpactSection';
import {
  JasmineUses,
  MarketDemand,
  ProjectHighlights,
  ProjectOverview,
} from '@/features/projects/components/brochure/BrochureOverviewAndMarket';
import {
  CultivationStages,
  HarvestingSection,
  LandAndRegistration,
  OrganisationSupport,
} from '@/features/projects/components/brochure/BrochureCultivationAndSupport';
import {
  IncomeBreakdown,
  MarketingProcess,
  ProjectBenefits,
  ProjectContact,
  ProjectFAQ,
} from '@/features/projects/components/brochure/BrochureMarketingAndFAQ';
import { EASE_EDITORIAL } from '@/lib/motion';
import { buildCloudinarySrcSet, optimizeCloudinaryUrl } from '@/utils/cloudinary-url';

const heading = 'font-serif text-3xl leading-tight font-semibold text-balance sm:text-5xl';
const SPRING = { stiffness: 180, damping: 18 };

/** Pulls its child gently toward the mouse. */
function Magnetic({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const x = useSpring(0, SPRING);
  const y = useSpring(0, SPRING);
  return (
    <m.div
      style={{ x, y }}
      className="inline-block"
      onPointerMove={(e: PointerEvent<HTMLDivElement>) => {
        if (reduce || e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.25);
        y.set((e.clientY - r.top - r.height / 2) * 0.35);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </m.div>
  );
}

/** 3D tilt that follows the mouse. */
function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const rotateX = useSpring(0, SPRING);
  const rotateY = useSpring(0, SPRING);
  return (
    <m.div
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={className}
      onPointerMove={(e: PointerEvent<HTMLDivElement>) => {
        if (reduce || e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        rotateX.set(((e.clientY - r.top) / r.height - 0.5) * -10);
        rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 10);
      }}
      onPointerLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
      }}
    >
      {children}
    </m.div>
  );
}

function Chapter({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-24 py-14 sm:py-20 ${className ?? ''}`}>
      {children}
    </section>
  );
}

function Hero({ project }: { project: (typeof projects)[number] }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 200]);
  const scale = useTransform(scrollY, [0, 800], [1.05, 1.2]);
  const fade = useTransform(scrollY, [0, 600], [1, 0.2]);
  const mx = useMotionValue(-600);
  const my = useMotionValue(-600);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mx}px ${my}px, rgba(190,230,140,0.2), transparent 70%)`;

  return (
    <section
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      className="relative flex min-h-[72svh] items-end overflow-clip bg-dark-green pt-16 pb-10 text-white lg:min-h-[82svh] lg:pb-16"
    >
      {project.image && (
        <m.img
          src={optimizeCloudinaryUrl(project.image, { width: 1600 })}
          srcSet={buildCloudinarySrcSet(project.image, [640, 1024, 1440, 1920])}
          sizes="100vw"
          alt=""
          style={reduce ? undefined : { y, scale }}
          className="absolute inset-0 h-full w-full object-cover will-change-transform"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-green via-dark-green/55 to-dark-green/10" />
      {!reduce && (
        <m.div aria-hidden="true" style={{ background: spotlight }} className="pointer-events-none absolute inset-0" />
      )}
      <Container className="relative z-10">
        <m.div style={reduce ? undefined : { opacity: fade }}>
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Projects', to: '/projects' },
              { label: project.title },
            ]}
          />
          <h1
            aria-label={project.title}
            className="mt-4 max-w-5xl font-serif text-4xl leading-[1.08] font-semibold break-words sm:text-6xl lg:text-7xl"
          >
            {project.title.split(' ').map((word, i) => (
              <span key={`${word}-${String(i)}`} aria-hidden="true" className="mr-[0.25em] inline-block max-w-full overflow-hidden pb-2 align-top">
                <m.span
                  initial={reduce ? false : { y: '115%', rotate: 6 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ duration: 0.9, delay: i * 0.08, ease: EASE_EDITORIAL }}
                  className="inline-block"
                >
                  {word}
                </m.span>
              </span>
            ))}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#overview" className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-warm-ivory px-6 py-3 text-sm font-semibold text-dark-green transition-colors hover:bg-light-green">
                Explore Project
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" aria-hidden="true" />
              </a>
            </Magnetic>
            {project.videoUrl && (
              <Magnetic>
                <a href={project.videoUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-medium backdrop-blur-md transition-colors hover:bg-white/15">
                  <Play className="h-4 w-4 fill-white transition-transform group-hover:scale-125" aria-hidden="true" /> Watch Project Story
                </a>
              </Magnetic>
            )}
            <Button as="link" to="/projects" variant="outline" size="sm" className="border-white/35 text-white hover:bg-white/15">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> All Projects
            </Button>
          </div>
        </m.div>
      </Container>
    </section>
  );
}

function Timeline({ items }: { items: string[] }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.55'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <ol ref={ref} className="relative space-y-4">
      <span aria-hidden="true" className="absolute top-0 bottom-0 left-4 w-px bg-white/15" />
      <m.span aria-hidden="true" style={{ scaleY }} className="absolute top-0 bottom-0 left-4 w-px origin-top bg-light-green" />
      {items.map((item, i) => (
        <m.li
          key={item}
          initial={reduce ? false : { opacity: 0.25, x: 48 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ margin: '0px 0px -20% 0px' }}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          className="group relative flex gap-3 sm:gap-5"
        >
          <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-light-green bg-dark-green text-xs font-semibold text-light-green transition group-hover:scale-125 group-hover:bg-light-green group-hover:text-dark-green">
            {i + 1}
          </span>
          <p className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-relaxed transition duration-300 group-hover:-translate-y-1 group-hover:border-light-green/60 group-hover:bg-white/10 sm:p-5 sm:text-base">
            {item}
          </p>
        </m.li>
      ))}
    </ol>
  );
}

/** Wrapping flex rows stretch to full width, so there are never empty cells. */
function Gallery({ urls, title }: { urls: string[]; title: string }) {
  return (
    <Chapter id="gallery" className="bg-white">
      <Container>
        <h2 className={`${heading} text-forest-green`}>Project Photographs</h2>
        <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
          {urls.map((url, i) => (
            <Tilt key={`${url}-${String(i)}`} className="min-w-0 flex-[1_1_16rem] hover:z-10">
              <MaskedImage
                src={url}
                alt={`${title} photograph ${String(i + 1)}`}
                aspectClassName="h-64 sm:h-80"
                className="rounded-2xl shadow-lg transition-shadow duration-500 hover:shadow-2xl"
                imgClassName="transition duration-700 hover:scale-110 hover:saturate-125"
              />
            </Tilt>
          ))}
        </div>
      </Container>
    </Chapter>
  );
}

function ChapterNav({ chapters }: { chapters: { id: string; label: string }[] }) {
  const [active, setActive] = useState('overview');

  // Reads the page directly, so brochure sections update the pill too.
  useEffect(() => {
    const update = () => {
      let current = chapters[0]?.id ?? '';
      for (const c of chapters) {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top < window.innerHeight / 2) current = c.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
    };
  }, [chapters]);

  // The negative margin equals the bar's height plus its offset, leaving no strip below the ending.
  return (
    <nav
      aria-label="Project chapters"
      className="sticky bottom-4 z-30 mx-auto -mt-[calc(3.5rem+max(1rem,env(safe-area-inset-bottom)))] mb-[max(1rem,env(safe-area-inset-bottom))] flex h-14 w-[calc(100%-1.5rem)] max-w-max overflow-x-auto rounded-full border border-white/20 bg-dark-green/85 p-1 shadow-xl backdrop-blur-md"
    >
      {chapters.map((c) => (
        <a
          key={c.id}
          href={`#${c.id}`}
          aria-current={active === c.id ? 'true' : undefined}
          className={`relative flex shrink-0 flex-auto items-center justify-center rounded-full px-3 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${active === c.id ? 'text-dark-green' : 'text-white/75 hover:bg-white/10 hover:text-white'}`}
        >
          {active === c.id && (
            <m.span layoutId="chapter-pill" transition={{ type: 'spring', ...SPRING, stiffness: 300, damping: 28 }} className="absolute inset-0 rounded-full bg-light-green" />
          )}
          <span className="relative">{c.label}</span>
        </a>
      ))}
    </nav>
  );
}

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((item) => item.isPublished && item.slug === slug);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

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

  const brochure = project.brochure;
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

  const activityImages = [
    project.activitiesBannerImage ?? project.image,
    project.activitiesImage,
  ].filter((src): src is string => Boolean(src));

  const hasImpact = support.length > 0 || outcomes.length > 0;

  const chapters = brochure
    ? [
        { id: 'overview', label: 'Overview' },
        { id: 'market', label: 'Market' },
        { id: 'grow', label: 'Grow' },
        { id: 'sell', label: 'Sell' },
        { id: 'income', label: 'Income' },
        { id: 'faq', label: 'FAQ' },
        { id: 'contact-project', label: 'Contact' },
      ]
    : [
        { id: 'overview', label: 'Story', show: true },
        { id: 'objectives', label: 'Goals', show: objectives.length > 0 },
        { id: 'activities', label: 'Work', show: activities.length > 0 },
        { id: 'support', label: 'Impact', show: hasImpact },
        { id: 'gallery', label: 'Photos', show: gallery.length > 0 },
      ].filter((c) => c.show);

  const impact = hasImpact && (
    <Chapter id="support">
      <Container>
        <ProjectImpactSection project={project} />
      </Container>
    </Chapter>
  );
  const photos = gallery.length > 0 && <Gallery urls={gallery} title={project.title} />;

  return (
    <>
      <SeoHead title={project.title} description={project.description} image={project.image || undefined} />
      <m.div aria-hidden="true" style={{ scaleX: progress }} className="fixed inset-x-0 top-20 z-30 h-1 origin-left bg-light-green" />

      <Hero key={project.slug} project={project} />
      <BannerMarquee items={[project.category, project.crop, project.location, project.targetBeneficiaries]} />
      <ProjectFacts project={project} />

      {brochure ? (
        <>
          <ProjectOverview project={project} brochure={brochure} />
          <ProjectHighlights brochure={brochure} />
          <JasmineUses brochure={brochure} />
          <MarketDemand brochure={brochure} />
          <LandAndRegistration brochure={brochure} />
          <OrganisationSupport brochure={brochure} />
          <CultivationStages project={project} brochure={brochure} />
          <HarvestingSection brochure={brochure} />
          <MarketingProcess brochure={brochure} />
          <IncomeBreakdown project={project} brochure={brochure} />
          <ProjectBenefits brochure={brochure} />
          {impact}
          {photos}
          <ProjectFAQ brochure={brochure} />
          <ProjectContact brochure={brochure} />
        </>
      ) : (
        <>
          <Chapter id="overview" className="!py-8 sm:!py-12">
            <Container>
              <ProjectAbout project={project} beats={[lead, ...paragraphs]} images={storyImages} />
            </Container>
          </Chapter>

          {objectives.length > 0 && (
            <Chapter id="objectives" className="bg-white">
              <Container>
                <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-16">
                  <div className="lg:sticky lg:top-28 lg:col-span-5">
                    <h2 className={`${heading} text-forest-green`}>Building a Greener and Prosperous Community</h2>
                    <p className="mt-4 text-charcoal/80">
                      Focused horticultural goals designed to support participating households and strengthen local livelihoods.
                    </p>
                    <div className="mt-5">
                      <Button as="link" to="/about" variant="secondary" size="sm">
                        Our Vision <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                  <ol className="lg:col-span-7">
                    {objectives.map((item, i) => (
                      <li key={item} style={{ top: `calc(6rem + ${String(Math.min(i, 5) * 0.75)}rem)` }} className="sticky mb-5 last:mb-0">
                        <m.div
                          initial={reduce ? false : { y: 70, scale: 0.92, rotate: i % 2 === 0 ? -2 : 2 }}
                          whileInView={{ y: 0, scale: 1, rotate: 0 }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{ type: 'spring', stiffness: 90, damping: 16 }}
                          className={`group relative flex min-h-44 flex-col justify-between gap-6 overflow-hidden rounded-3xl p-6 shadow-[0_-12px_32px_-16px_rgba(0,0,0,0.35)] sm:min-h-52 sm:p-9 ${i % 2 === 0 ? 'bg-dark-green text-white' : 'bg-light-green text-dark-green'}`}
                        >
                          <span aria-hidden="true" className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-current opacity-5 transition-transform duration-700 group-hover:scale-[5]" />
                          <span className="font-serif text-2xl font-semibold transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <p className="relative text-lg leading-snug font-semibold text-pretty sm:text-2xl">{item}</p>
                        </m.div>
                      </li>
                    ))}
                  </ol>
                </div>
              </Container>
            </Chapter>
          )}

          {activities.length > 0 && (
            <Chapter id="activities" className="bg-dark-green text-white">
              <Container>
                <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
                  <div className="lg:sticky lg:top-28">
                    <h2 className={heading}>From Planting to Prosperity</h2>
                    <p className="mt-4 text-warm-ivory/85">
                      Comprehensive guidance and field-level support at every stage of cultivation.
                    </p>
                    <div className="mt-6 flex gap-4">
                      {activityImages.map((src, i) => (
                        <Tilt key={`${src}-${String(i)}`} className="min-w-0 flex-1">
                          <MaskedImage
                            src={src}
                            alt="Field training and cultivation activities"
                            aspectClassName="h-[45svh]"
                            className="rounded-2xl"
                            imgClassName="transition-transform duration-700 hover:scale-110"
                          />
                        </Tilt>
                      ))}
                    </div>
                  </div>
                  <Timeline items={activities} />
                </div>
              </Container>
            </Chapter>
          )}

          {impact}
          {photos}
        </>
      )}

      {/* Ending */}
      <section className="relative overflow-hidden bg-dark-green pt-20 pb-32 text-center text-white sm:py-32">
        {['-top-24 -left-24', '-right-24 -bottom-24'].map((position, i) => (
          <m.span
            key={position}
            aria-hidden="true"
            animate={reduce ? undefined : { x: [0, i ? -90 : 90, 0], y: [0, i ? -50 : 50, 0], scale: [1, 1.25, 1] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className={`pointer-events-none absolute h-96 w-96 rounded-full bg-light-green/20 blur-3xl ${position}`}
          />
        ))}
        <Container className="relative">
          <MotionReveal direction="scale">
            <p className={`mx-auto max-w-3xl italic ${heading}`}>
              Let’s grow together for a greener, more prosperous community.
            </p>
            <div className="mt-8 flex justify-center">
              <Magnetic>
                <Button as="link" to="/contact" variant="accent" size="lg" className="bg-warm-ivory text-dark-green hover:bg-light-green">
                  Get in Touch <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Magnetic>
            </div>
          </MotionReveal>
        </Container>
      </section>

      <ChapterNav chapters={chapters} />
    </>
  );
}