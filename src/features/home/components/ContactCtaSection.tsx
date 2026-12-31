import { ArrowRight, Mail, Phone } from 'lucide-react';
import { homeContent } from '@/data/home/home-content';
import { contactInfo } from '@/data/site/contact';
import { siteImages } from '@/config/images';
import { Container } from '@/components/layout/Container';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { Button } from '@/components/ui/Button';
import {
  buildCloudinarySrcSet,
  optimizeCloudinaryUrl,
} from '@/utils/cloudinary-url';

export function ContactCtaSection() {
  const { contactCta } = homeContent;

  return (
    <section className="relative overflow-hidden bg-dark-green py-16 text-white sm:py-24">
      {siteImages.homeHero && (
        <img
          src={optimizeCloudinaryUrl(siteImages.homeHero, { width: 1400 })}
          srcSet={buildCloudinarySrcSet(siteImages.homeHero, [640, 1024, 1440])}
          sizes="100vw"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
          loading="lazy"
          decoding="async"
        />
      )}
      <div
        className="absolute inset-0 bg-gradient-to-r from-dark-green/95 via-forest-green/85 to-dark-green/90"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <MotionReveal>
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-white/15 bg-dark-green/70 p-6 shadow-lg sm:gap-8 sm:p-10 lg:flex-row lg:items-center lg:p-12">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.18em] text-light-green uppercase">
                {contactCta.eyebrow}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-white sm:text-4xl">
                {contactCta.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-warm-ivory/85">
                {contactCta.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button as="link" to={contactCta.primaryCtaTo} variant="accent" size="lg">
                {contactCta.primaryCtaLabel}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
              <Button
                as="a"
                href={`tel:${contactInfo.phone}`}
                variant="outline"
                size="lg"
                className="border-white/40 text-white hover:border-white hover:bg-white/10"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Us
              </Button>
              <Button
                as="a"
                href={`mailto:${contactInfo.email}`}
                variant="outline"
                size="lg"
                className="border-white/40 text-white hover:border-white hover:bg-white/10"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email
              </Button>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
