import { useRef, type PointerEvent, type ReactNode } from 'react';
import { m, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowRight, Clock, ExternalLink, MapPin } from 'lucide-react';
import { aboutContent } from '@/data/about/about-content';
import { contactInfo } from '@/data/site/contact';
import { organizationLocation } from '@/config/location';
import { siteImages } from '@/config/images';
import { Container } from '@/components/layout/Container';
import { OrganizationMap } from '@/components/location/OrganizationMap';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { ParallaxImage } from '@/components/motion/ParallaxImage';
import { Button } from '@/components/ui/Button';

/* Lets a button lean toward the mouse */
function Magnetic({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15 });
  const springY = useSpring(y, { stiffness: 200, damping: 15 });

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.25);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div onPointerMove={move} onPointerLeave={reset}>
      <m.div style={{ x: springX, y: springY }}>{children}</m.div>
    </div>
  );
}

export function AboutLocationAndCta() {
  const { locationSection, closingCta } = aboutContent;
  const ctaRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ctaRef, offset: ['start end', 'start 20%'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [80, 32]);
  const banner = siteImages.aboutBanner || siteImages.homeHero;

  const { latitude, longitude, googleMapsUrl } = organizationLocation;
  const directionsUrl =
    googleMapsUrl ||
    (latitude !== null && longitude !== null
      ? `https://www.google.com/maps/dir/?api=1&destination=${String(latitude)},${String(longitude)}`
      : null);

  return (
    <>
      <section id="location" className="overflow-x-clip bg-warm-ivory py-12 sm:py-16">
        <Container>
          <MotionReveal>
            <h2 className="font-serif text-3xl font-semibold text-forest-green sm:text-4xl">
              {locationSection.heading}
            </h2>
          </MotionReveal>

          <MotionReveal className="mt-7">
            <div className="relative isolate overflow-hidden rounded-3xl border border-natural-beige bg-dark-green shadow-sm lg:h-[28rem]">
              {/* Map fills the box */}
              <div className="h-72 sm:h-80 lg:absolute lg:inset-0 lg:h-full [&>*]:!h-full [&>*]:!w-full [&>*]:!rounded-none [&>*]:!border-0 [&_iframe]:!h-full [&_iframe]:!w-full">
                <OrganizationMap location={organizationLocation} />
              </div>

              {/* Address card: below the map on phones, floating on it on desktop */}
              <div className="group relative z-10 bg-dark-green p-6 text-white transition-shadow duration-300 sm:p-7 lg:pointer-events-none lg:absolute lg:inset-y-0 lg:left-0 lg:flex lg:w-[30rem] lg:flex-col lg:items-start lg:justify-center lg:bg-transparent lg:bg-gradient-to-r lg:from-dark-green/95 lg:via-dark-green/75 lg:to-transparent lg:pr-32 [&_a]:pointer-events-auto [&_address]:pointer-events-auto">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-forest-green transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110"
                >
                  <MapPin className="h-5 w-5" />
                </span>
                <address className="mt-4 not-italic">
                  {organizationLocation.addressLines.map((line, index) => (
                    <span
                      key={line}
                      className={
                        index === 0
                          ? 'mb-1 block font-serif text-lg font-semibold'
                          : 'block text-sm leading-relaxed text-white/85'
                      }
                    >
                      {line}
                    </span>
                  ))}
                </address>
                {contactInfo.officeHours && (
                  <div className="mt-4 flex items-start gap-2.5 border-t border-white/15 pt-3.5 text-sm text-white/90">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-light-green"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-white">
                        {contactInfo.officeHours}
                      </p>
                      {contactInfo.officeHolidayNote && (
                        <p className="text-xs text-light-green/90">
                          {contactInfo.officeHolidayNote}
                        </p>
                      )}
                    </div>
                  </div>
                )}
                {directionsUrl && (
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-forest-green transition-all duration-300 hover:gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {locationSection.directionsLabel}
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </MotionReveal>
        </Container>
      </section>

      <section ref={ctaRef} className="overflow-x-clip bg-warm-ivory px-3 pb-3 sm:px-6 sm:pb-6">
        <m.div
          style={{ scale: reduce ? 1 : scale, borderRadius: reduce ? 32 : radius }}
          className="relative isolate overflow-hidden bg-dark-green py-12 text-white sm:py-14"
        >
          {banner && (
            <ParallaxImage className="pointer-events-none absolute inset-0 -z-10" offset={26}>
              <img src={banner} alt="" className="h-full w-full scale-110 object-cover opacity-30" loading="lazy" />
            </ParallaxImage>
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-br from-dark-green/95 via-dark-green/80 to-forest-green/80"
          />

          <Container>
            <MotionReveal className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
              <h2 className="font-serif text-3xl leading-tight font-semibold sm:text-4xl">{closingCta.heading}</h2>
              <p className="mt-3 text-base leading-relaxed text-warm-ivory/90">
                {closingCta.description}
              </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-4">
                <Magnetic>
                  <Button as="link" to={closingCta.primaryCtaTo} variant="accent" size="lg">
                    {closingCta.primaryCtaLabel}
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Button>
                </Magnetic>
                <Magnetic>
                  <Button
                    as="link"
                    to={closingCta.secondaryCtaTo}
                    variant="outline"
                    size="lg"
                    className="border-white/45 text-white hover:border-white hover:bg-white/10"
                  >
                    {closingCta.secondaryCtaLabel}
                  </Button>
                </Magnetic>
              </div>
            </MotionReveal>
          </Container>
        </m.div>
      </section>
    </>
  );
}