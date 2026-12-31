import { Link } from 'react-router-dom';
import { m, useReducedMotion } from 'motion/react';
import { ArrowRight, Sprout, Users } from 'lucide-react';
import { groups } from '@/data/groups/groups';
import { homeContent } from '@/data/home/home-content';
import { organization } from '@/data/site/organization';
import { Container } from '@/components/layout/Container';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { OptimizedImage } from '@/components/common/OptimizedImage';
import { Button } from '@/components/ui/Button';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '@/lib/motion';
import { cn } from '@/utils/cn';

export function CommunityPreviewSection() {
  const { communityPreview } = homeContent;
  const publishedGroups = groups.filter((group) => group.isPublished);
  const reduce = useReducedMotion();

  if (publishedGroups.length === 0) return null;

  return (
    <section
      id="community-groups"
      className="bg-warm-ivory py-16 sm:py-24"
    >
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Sticky Editorial Header */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <MotionReveal>
              <p className="inline-flex items-center gap-1.5 rounded-full border border-forest-green/20 bg-white px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-forest-green uppercase">
                <Users className="h-3.5 w-3.5 text-leaf-green" aria-hidden="true" />
                {communityPreview.eyebrow}
              </p>
              <h2 className="mt-4 font-serif text-3xl leading-tight font-semibold text-forest-green sm:text-4xl lg:text-5xl">
                {communityPreview.title}
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-charcoal/75 sm:text-base">
                {communityPreview.subtitle}
              </p>

              <div className="mt-7">
                <Button
                  as="link"
                  to={communityPreview.ctaTo}
                  variant="secondary"
                  size="md"
                >
                  {communityPreview.ctaLabel}
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Button>
              </div>
            </MotionReveal>
          </div>

          {/* Stacking Cards on Scroll */}
          <ol className="lg:col-span-7">
            {publishedGroups.map((group, index) => {
              const isDark = index % 2 === 1;
              return (
                <li
                  key={group.id}
                  style={{
                    top: `calc(6.5rem + ${String(index * 1.25)}rem)`,
                  }}
                  className="sticky mb-6 last:mb-0"
                >
                  <m.article
                    initial={reduce ? false : { opacity: 0, y: 36, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={VIEWPORT_ONCE}
                    transition={{
                      duration: 0.6,
                      ease: EASE_EDITORIAL,
                    }}
                    className={cn(
                      'group overflow-hidden rounded-[2rem] shadow-[0_-12px_36px_-18px_rgba(18,61,37,0.35)] transition-shadow duration-500 hover:shadow-2xl',
                      isDark
                        ? 'bg-dark-green text-white'
                        : 'border border-natural-beige/80 bg-white text-forest-green',
                    )}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-12">
                      {/* Image */}
                      <div className="relative overflow-hidden sm:col-span-5">
                        <OptimizedImage
                          src={group.image}
                          alt={`${group.name} — formed by ${organization.name}`}
                          aspectClassName="aspect-[16/10] sm:aspect-auto sm:h-full sm:min-h-60"
                          imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                          width={720}
                          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 42vw, 100vw"
                          fallbackLabel={group.name}
                        />
                        <span
                          aria-hidden="true"
                          className="absolute top-3 left-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-dark-green/80 font-serif text-xs font-semibold text-light-green backdrop-blur-sm"
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>

                      {/* Minimal Content */}
                      <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-8">
                        <div>
                          <span
                            className={cn(
                              'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold',
                              isDark
                                ? 'bg-white/10 text-light-green'
                                : 'bg-light-green/55 text-forest-green',
                            )}
                          >
                            <Sprout
                              className="h-3 w-3 shrink-0"
                              aria-hidden="true"
                            />
                            Formed by {organization.shortName}
                          </span>

                          <h3
                            className={cn(
                              'mt-4 font-serif text-2xl leading-snug font-semibold sm:text-3xl',
                              isDark ? 'text-white' : 'text-forest-green',
                            )}
                          >
                            {group.name}
                          </h3>

                          <p
                            className={cn(
                              'mt-2 text-sm',
                              isDark ? 'text-warm-ivory/75' : 'text-charcoal/70',
                            )}
                          >
                            Formed by {organization.name}.
                          </p>
                        </div>

                        <div className="mt-7">
                          <Link
                            to={`/gallery/groups/${group.slug}`}
                            className={cn(
                              'inline-flex items-center gap-2 text-sm font-semibold transition-colors',
                              isDark
                                ? 'text-light-green hover:text-white'
                                : 'text-forest-green hover:text-dark-green',
                            )}
                          >
                            <span>View Gallery</span>
                            <ArrowRight
                              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </m.article>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
