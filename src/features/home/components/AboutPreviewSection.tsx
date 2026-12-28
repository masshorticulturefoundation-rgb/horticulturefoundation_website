import { useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, m, stagger, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react';
import { ArrowRight, Eye, Sprout, Target } from 'lucide-react';
import { homeContent } from '@/data/home/home-content';
import { aboutContent } from '@/data/about/about-content';
import { organization } from '@/data/site/organization';
import { siteImages } from '@/config/images';
import { Container } from '@/components/layout/Container';
import { MaskedImage } from '@/components/motion/MaskedImage';
import { Button } from '@/components/ui/Button';
import { EASE_EDITORIAL } from '@/lib/motion';
import { cn } from '@/utils/cn';

type PillarTab = 'vision' | 'mission';

/** A word that darkens as the reader scrolls past it. */
function InkWord({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <m.span style={{ opacity }}>{word} </m.span>;
}

/** Feeds the cursor position to CSS for the spotlight. */
function spotlight(e: PointerEvent<HTMLElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${String(e.clientX - box.left)}px`);
  e.currentTarget.style.setProperty('--y', `${String(e.clientY - box.top)}px`);
}

export function AboutPreviewSection() {
  const { aboutPreview } = homeContent;
  const reduce = useReducedMotion();

  const pillars = [
    { key: 'vision' as const, Icon: Eye, ...aboutContent.vision },
    { key: 'mission' as const, Icon: Target, ...aboutContent.mission },
  ].filter((p) => p.description.trim().length > 0);

  const [activeKey, setActiveKey] = useState<PillarTab>('vision');
  const active = pillars.find((p) => p.key === activeKey) ?? pillars[0];
  const secondaryPhoto = siteImages.aboutBanner || siteImages.homeHero;
  const introWords = aboutContent.introduction.split(' ');

  const introRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const stagesRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: intro } = useScroll({ target: introRef, offset: ['start 0.9', 'end 0.55'] });
  const { scrollYProgress: pass } = useScroll({ target: imageRef, offset: ['start end', 'end start'] });
  const { scrollYProgress: path } = useScroll({ target: stagesRef, offset: ['start 0.95', 'end 0.65'] });

  const scale = useTransform(pass, [0, 0.5, 1], [1.08, 1.02, 1]);
  const floatY = useTransform(pass, [0, 1], [48, -40]);
  const lineScale = useSpring(path, { stiffness: 120, damping: 30 });

  return (
    <section className="overflow-clip bg-warm-ivory py-14 sm:py-24">
      <Container>
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <p className="font-serif text-lg text-leaf-green italic">{aboutPreview.eyebrow}</p>
            <m.h2
              initial={reduce ? false : 'hidden'}
              whileInView="shown"
              viewport={{ once: true, amount: 0.6 }}
              transition={{ delayChildren: stagger(0.07) }}
              className="mt-2 font-serif text-3xl leading-[1.15] font-semibold break-words text-forest-green sm:text-5xl lg:text-6xl"
            >
              {aboutPreview.title.split(' ').map((word, i) => (
                <span key={`${word}-${String(i)}`}>
                  <span className="inline-block overflow-hidden pb-1 align-bottom">
                    <m.span
                      className="inline-block"
                      variants={{ hidden: { y: '110%' }, shown: { y: 0 } }}
                      transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
                    >
                      {word}
                    </m.span>
                  </span>{' '}
                </span>
              ))}
            </m.h2>
          </div>

          <div className="lg:col-span-5">
            <p ref={introRef} className="text-base leading-relaxed text-charcoal sm:text-lg">
              {reduce
                ? aboutContent.introduction
                : introWords.map((word, i) => (
                    <InkWord
                      key={`${word}-${String(i)}`}
                      word={word}
                      progress={intro}
                      range={[i / introWords.length, (i + 1) / introWords.length]}
                    />
                  ))}
            </p>
            <div className="mt-5">
              <Button as="link" to={aboutPreview.ctaTo} variant="primary" size="md">
                {aboutPreview.ctaLabel}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </Container>

      {/* Foundation image with GPU-composited scroll scale; second photo drifts over it */}
      <div ref={imageRef} className="relative mt-10">
        <div className="relative h-[52svh] min-h-80 overflow-hidden lg:h-[82svh]">
          <m.div style={reduce ? undefined : { scale }} className="absolute inset-0 will-change-transform">
            <MaskedImage
              src={siteImages.aboutIntro}
              alt={`${organization.name} overview`}
              aspectClassName="h-full"
              className="h-full"
              width={1400}
              fallbackLabel={organization.name}
            />
          </m.div>
        </div>
        <p className="absolute top-4 left-1/2 flex w-max max-w-[85%] -translate-x-1/2 items-center gap-2 rounded-2xl border border-white/40 bg-dark-green/80 px-4 py-2 text-center text-xs font-medium text-white sm:text-sm">
          <Sprout className="h-4 w-4 shrink-0 text-light-green" aria-hidden="true" />
          <span>{aboutContent.whoWeAre.floatingLabel}</span>
        </p>
        {secondaryPhoto && (
          <m.div
            style={reduce ? undefined : { y: floatY }}
            className="absolute right-[6%] -bottom-10 hidden w-64 rotate-3 overflow-hidden rounded-2xl border-4 border-warm-ivory shadow-2xl transition-[rotate] duration-500 hover:rotate-0 md:block lg:w-80"
          >
            <MaskedImage
              src={secondaryPhoto}
              alt="Sustainable horticulture and community cultivation"
              aspectClassName="aspect-[4/3]"
              imgClassName="transition-transform duration-700 hover:scale-110"
            />
          </m.div>
        )}
      </div>

      <Container>
        <div
          onPointerMove={spotlight}
          className="relative z-10 -mt-8 rounded-[2rem] bg-dark-green bg-[radial-gradient(450px_circle_at_var(--x,100%)_var(--y,0%),rgba(132,190,90,0.25),transparent_65%)] p-6 text-white shadow-2xl sm:-mt-16 sm:p-10 md:max-w-2xl"
        >
          <div role="tablist" aria-label="Vision and Mission" className="inline-flex flex-wrap rounded-full bg-white/10 p-1">
            {pillars.map(({ key, Icon, title }) => (
              <button
                key={key}
                id={`pillar-tab-${key}`}
                role="tab"
                type="button"
                aria-selected={active.key === key}
                aria-controls="pillar-panel"
                onClick={() => {
                  setActiveKey(key);
                }}
                  className={cn(
                    'relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors',
                    active.key === key ? 'text-forest-green' : 'text-white/80 hover:text-white',
                  )}
                >
                  {active.key === key && (
                    <m.span layoutId="home-about-pillar" className="absolute inset-0 rounded-full bg-warm-ivory" />
                  )}
                  <Icon className="relative h-4 w-4" aria-hidden="true" />
                  <span className="relative">{title}</span>
                </button>
              ))}
            </div>
            <div id="pillar-panel" role="tabpanel" aria-labelledby={`pillar-tab-${active.key}`} className="mt-5 min-h-36">
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={active.key}
                  initial={{ opacity: 0, y: reduce ? 0 : 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduce ? 0 : -20 }}
                  transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                >
                  <h3 className="font-serif text-2xl font-semibold sm:text-3xl">{active.heading}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-warm-ivory/90 sm:text-base">{active.description}</p>
                </m.div>
              </AnimatePresence>
            </div>
          </div>

        {/* The four stages, joined by a line that draws on scroll */}
        <div ref={stagesRef} className="mt-12">
          <div className="h-px bg-natural-beige">
            <m.div style={reduce ? undefined : { scaleX: lineScale }} className="h-full origin-left bg-forest-green" />
          </div>
          <ol className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {aboutContent.approachSection.stages.map((stage) => (
              <li
                key={stage.stage}
                className="group relative min-w-0 overflow-hidden rounded-2xl border border-natural-beige bg-white p-4 sm:p-6"
              >
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-forest-green transition-transform duration-500 ease-out group-hover:scale-y-100 motion-reduce:transition-none" />
                <span className="relative font-serif text-3xl text-leaf-green transition-colors duration-500 group-hover:text-light-green">
                  {String(stage.stage).padStart(2, '0')}
                </span>
                <h4 className="relative mt-3 font-serif text-sm font-semibold break-words text-forest-green transition-colors duration-500 group-hover:text-white sm:text-lg">
                  {stage.title}
                </h4>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}