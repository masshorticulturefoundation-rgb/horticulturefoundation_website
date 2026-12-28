import { m } from 'motion/react';
import { aboutContent } from '@/data/about/about-content';
import { siteImages } from '@/config/images';
import { Container } from '@/components/layout/Container';
import { BannerMarquee } from '@/components/common/BannerMarquee';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { ParallaxImage } from '@/components/motion/ParallaxImage';
import { fadeUpVariants, staggerContainerVariants } from '@/lib/motion';
import {
  buildCloudinarySrcSet,
  optimizeCloudinaryUrl,
} from '@/utils/cloudinary-url';

const marqueeItems = [
  'Public Charitable Trust',
  'Horticulture Development',
  'Community Empowerment',
  'Sustainable Livelihoods',
  'Alathur, Palakkad',
];

export function AboutHero() {
  const { hero } = aboutContent;
  const bannerImage = siteImages.aboutBanner || siteImages.homeHero;

  return (
    <>
      <section className="relative overflow-hidden bg-dark-green py-8 text-white sm:py-11 lg:py-20">
        {bannerImage && (
          <ParallaxImage
            className="pointer-events-none absolute inset-0"
            offset={16}
          >
            <img
              src={optimizeCloudinaryUrl(bannerImage, { width: 1600 })}
              srcSet={buildCloudinarySrcSet(bannerImage, [640, 1024, 1440, 1920])}
              sizes="100vw"
              alt=""
              aria-hidden="true"
              className="h-full w-full scale-105 object-cover"
              loading="eager"
            />
          </ParallaxImage>
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-dark-green/85 via-dark-green/55 to-dark-green/35"
          aria-hidden="true"
        />

        <Container className="relative z-10">
          <Breadcrumbs
            items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
          />

          <m.div
            variants={staggerContainerVariants}
            initial="hidden"
            animate="visible"
            className="mt-4 flex flex-col justify-between gap-4 sm:mt-6 lg:flex-row lg:items-end"
          >
            <m.h1
              variants={fadeUpVariants}
              className="max-w-2xl font-serif text-2xl leading-tight font-semibold text-white sm:text-4xl lg:text-5xl"
            >
              {hero.heading}
            </m.h1>

            <m.div
              variants={fadeUpVariants}
              className="flex flex-wrap items-center gap-2.5"
            >
              <a
                href="#mission"
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-dark-green transition-all duration-200 hover:bg-light-green active:scale-[0.98] sm:px-5 sm:text-sm"
              >
                {hero.primaryCtaLabel}
              </a>
              <a
                href="#objectives"
                className="inline-flex items-center gap-2 rounded-full border border-white/45 bg-dark-green/40 px-4 py-2 text-xs font-medium text-white backdrop-blur-xs transition-all duration-200 hover:border-white hover:bg-dark-green/70 active:scale-[0.98] sm:px-5 sm:text-sm"
              >
                {hero.secondaryCtaLabel}
              </a>
            </m.div>
          </m.div>
        </Container>
      </section>

      {/* Kinetic Running Marquee Strip */}
      <BannerMarquee items={marqueeItems} />
    </>
  );
}
