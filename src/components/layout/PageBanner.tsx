import { Container } from '@/components/layout/Container';
import { BannerMarquee } from '@/components/common/BannerMarquee';
import {
  Breadcrumbs,
  type BreadcrumbItem,
} from '@/components/navigation/Breadcrumbs';
import {
  buildCloudinarySrcSet,
  optimizeCloudinaryUrl,
} from '@/utils/cloudinary-url';

interface PageBannerProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  breadcrumbs: BreadcrumbItem[];
  marqueeItems?: ReadonlyArray<string | undefined | null>;
}

export function PageBanner({
  title,
  backgroundImage,
  breadcrumbs,
  marqueeItems,
}: PageBannerProps) {
  return (
    <>
      <section className="relative overflow-hidden bg-dark-green py-8 text-white sm:py-11 lg:py-20">
        {backgroundImage && (
          <img
            src={optimizeCloudinaryUrl(backgroundImage, { width: 1600 })}
            srcSet={buildCloudinarySrcSet(backgroundImage, [640, 1024, 1440, 1920])}
            sizes="100vw"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover animate-ken-burns"
            loading="eager"
          />
        )}
        <div
          className={
            backgroundImage
              ? 'absolute inset-0 bg-gradient-to-r from-dark-green/80 via-dark-green/45 to-forest-green/20'
              : 'absolute inset-0 bg-gradient-to-r from-dark-green via-dark-green/90 to-forest-green/85'
          }
          aria-hidden="true"
        />
        <Container className="relative z-10">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end md:gap-6">
            <div className="max-w-2xl animate-fade-up">
              <Breadcrumbs items={breadcrumbs} />
              <h1 className="mt-2.5 font-serif text-2xl leading-tight font-semibold text-white sm:text-3xl lg:text-4xl">
                {title}
              </h1>
            </div>
          </div>
        </Container>
      </section>

      {marqueeItems && marqueeItems.length > 0 && (
        <BannerMarquee items={marqueeItems} />
      )}
    </>
  );
}
