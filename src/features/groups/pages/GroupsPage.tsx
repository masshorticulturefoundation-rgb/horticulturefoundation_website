import { useRef, type ReactNode } from 'react';
import { m, useInView, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { ArrowRight, Users } from 'lucide-react';
import { groups } from '@/data/groups/groups';
import { siteImages } from '@/config/images';
import { PageBanner } from '@/components/layout/PageBanner';
import { SeoHead } from '@/components/common/SeoHead';
import { Container } from '@/components/layout/Container';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { Button } from '@/components/ui/Button';
import { GroupCard } from '@/features/groups/components/GroupCard';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '@/lib/motion';

/* Lights up on hover (mouse) and when centred on screen (touch) */
function GroupSlot({ id, index, children }: { id: string; index: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const centred = useInView(ref, { margin: '-40% 0px -40% 0px' });
  const reduce = useReducedMotion();

  return (
    <m.div
      id={id}
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 56, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.7, delay: (index % 2) * 0.1, ease: EASE_EDITORIAL }}
      className={`scroll-mt-28 ${index % 2 ? 'md:translate-y-10' : ''}`}
    >
      <div
        className={`h-full rounded-[1.75rem] p-1.5 transition-all duration-500 hover:-translate-y-2 hover:bg-forest-green hover:shadow-2xl motion-reduce:hover:translate-y-0 [&>*]:h-full ${
          centred ? '[@media(hover:none)]:bg-forest-green [@media(hover:none)]:shadow-xl' : ''
        }`}
      >
        {children}
      </div>
    </m.div>
  );
}

export function GroupsPage() {
  const publishedGroups = groups.filter((group) => group.isPublished);
  const marqueeItems = publishedGroups.map((group) => group.name);
  const listRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 70%', 'end 70%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  const jumpTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });

  return (
    <>
      <SeoHead
        title="Community Groups"
        description="SHG, JLG, Farmers Club, and Women Horti Club collectives formed and organised by Mass Horticulture Foundation."
      />
      <PageBanner
        title="Groups Formed & Organised by Mass Horticulture Foundation"
        backgroundImage={siteImages.groupsBanner}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Groups' }]}
        marqueeItems={marqueeItems}
      />

      <section className="overflow-x-clip bg-warm-ivory py-14 sm:py-20">
        <Container>
          <div ref={listRef}>
            {publishedGroups.length === 0 ? (
              <div className="mx-auto max-w-lg rounded-3xl bg-white p-10 text-center">
                <Users className="mx-auto h-10 w-10 text-leaf-green" aria-hidden="true" />
                <h2 className="mt-4 font-serif text-2xl font-semibold text-forest-green">Community Groups</h2>
                <p className="mt-2 text-sm text-charcoal/80">Community group profiles will be published here soon.</p>
              </div>
            ) : (
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="self-start lg:sticky lg:top-28 lg:col-span-4">
                  <MotionReveal>
                    <p className="inline-flex items-center gap-1.5 rounded-full border border-forest-green/20 bg-white px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-forest-green uppercase">
                      <Users className="h-3.5 w-3.5 text-leaf-green" aria-hidden="true" />
                      Parent Organisation
                    </p>
                    <h2 className="mt-4 font-serif text-3xl leading-tight font-semibold text-forest-green sm:text-4xl lg:text-[2.6rem]">
                      Led by Mass Horticulture Foundation
                    </h2>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-charcoal/80">
                      Every group listed here is directly formed, guided, and organised by Mass Horticulture Foundation to support local growers and families.
                    </p>
                  </MotionReveal>

                  <nav aria-label="Jump to a group" className="mt-6 flex flex-wrap gap-2 lg:flex-col lg:items-start">
                    {publishedGroups.map((group) => (
                      <button
                        key={group.id}
                        type="button"
                        onClick={() => jumpTo(`group-${group.id}`)}
                        className="group flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2.5 text-left text-sm font-medium text-forest-green transition-all duration-300 hover:bg-dark-green hover:text-white focus-visible:outline-2 focus-visible:outline-forest-green"
                      >
                        {group.name}
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                      </button>
                    ))}
                  </nav>

                  <div aria-hidden="true" className="mt-8 hidden h-1 max-w-48 overflow-hidden rounded-full bg-natural-beige lg:block">
                    <m.div style={{ scaleX: reduce ? 1 : progress }} className="h-full origin-left bg-forest-green" />
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2 md:pb-10 lg:col-span-8">
                  {publishedGroups.map((group, index) => (
                    <GroupSlot key={group.id} id={`group-${group.id}`} index={index}>
                      <GroupCard group={group} />
                    </GroupSlot>
                  ))}
                </div>
              </div>
            )}
          </div>

          <MotionReveal className="mt-14 flex flex-col gap-6 rounded-3xl bg-dark-green p-7 text-white sm:p-10 md:flex-row md:items-center md:justify-between">
            <h2 className="font-serif text-2xl font-semibold">Want to join or start a group?</h2>
            <Button as="link" to="/contact" variant="accent" size="lg">
              Talk to Our Team
            </Button>
          </MotionReveal>
        </Container>
      </section>
    </>
  );
}