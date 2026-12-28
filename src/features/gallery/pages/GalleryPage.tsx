import { useEffect, useRef, useState } from 'react';
import { m, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { galleryCategories } from '@/config/cloudinary';
import { siteImages } from '@/config/images';
import { PageBanner } from '@/components/layout/PageBanner';
import { SeoHead } from '@/components/common/SeoHead';
import { Container } from '@/components/layout/Container';
import { GalleryView } from '@/features/gallery/components/GalleryView';
import { EASE_EDITORIAL } from '@/lib/motion';
import { cn } from '@/utils/cn';

export function GalleryPage() {
  const [selectedCategoryId, setSelectedCategoryId] = useState(galleryCategories[0]?.id ?? 'all');
  const [pill, setPill] = useState({ left: 0, width: 0 });
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const barRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const activeIndex = Math.max(0, galleryCategories.findIndex((cat) => cat.id === selectedCategoryId));
  const activeCategory = galleryCategories[activeIndex];
  const nextCategory = galleryCategories[(activeIndex + 1) % galleryCategories.length];
  const marqueeItems = galleryCategories.filter((cat) => cat.id !== 'all').map((cat) => cat.label);

  // Slide the highlight under the selected filter and keep that filter in view
  useEffect(() => {
    const measure = () => {
      const button = buttons.current.get(activeCategory.id);
      const bar = barRef.current;
      if (!button || !bar) return;
      setPill({ left: button.offsetLeft, width: button.offsetWidth });
      bar.scrollTo({
        left: button.offsetLeft - (bar.clientWidth - button.offsetWidth) / 2,
        behavior: reduce ? 'auto' : 'smooth',
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    const button = buttons.current.get(activeCategory.id);
    if (button) observer.observe(button);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [activeCategory.id, reduce]);

  const showNext = () => {
    setSelectedCategoryId(nextCategory.id);
    topRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <>
      <SeoHead
        title="Gallery"
        description="Photographs from Mass Horticulture Foundation field activities and community groups."
      />
      <PageBanner
        title="Moments of Growth and Progress"
        backgroundImage={siteImages.galleryBanner}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
        marqueeItems={marqueeItems}
      />

      <div ref={topRef} className="scroll-mt-20 bg-warm-ivory">
        {/* Floating filter bar that stays with the visitor */}
        <div className="sticky top-20 z-30 flex justify-center px-3 pt-6">
          <div
            ref={barRef}
            role="group"
            aria-label="Gallery category filters"
            className="relative flex max-w-full gap-1 overflow-x-auto rounded-full border border-natural-beige/70 bg-white/85 p-1.5 shadow-lg backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-1.5 left-0 rounded-full bg-dark-green transition-all duration-500 ease-out motion-reduce:transition-none"
              style={{ width: pill.width, transform: `translateX(${pill.left}px)` }}
            />
            {galleryCategories.map((category) => {
              const isSelected = category.id === activeCategory.id;
              return (
                <button
                  key={category.id}
                  ref={(node) => {
                    if (node) buttons.current.set(category.id, node);
                    else buttons.current.delete(category.id);
                  }}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCategoryId(category.id)}
                  className={cn(
                    'relative shrink-0 cursor-pointer rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-colors duration-300',
                    isSelected ? 'text-white' : 'text-charcoal hover:text-forest-green',
                  )}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <section className="overflow-x-clip py-10 sm:py-14">
          <Container>
            {/* Large title that changes with the category */}
            <div className="overflow-hidden border-b border-natural-beige pb-5">
              <m.h2
                key={activeCategory.id}
                initial={reduce ? false : { y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
                className="font-serif text-4xl leading-tight font-semibold text-forest-green sm:text-6xl"
              >
                {activeCategory.label}
              </m.h2>
            </div>

            <m.div
              key={activeCategory.id}
              initial={reduce ? false : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE_EDITORIAL }}
              className="mt-8 min-h-[50vh] [&_img]:transition-[filter] [&_img]:duration-500 [&_img:hover]:brightness-110 [&_img:hover]:saturate-125"
            >
              <GalleryView tag={activeCategory.tag} categoryLabel={activeCategory.label} />
            </m.div>

            {galleryCategories.length > 1 && (
              <button
                type="button"
                onClick={showNext}
                className="group mt-14 flex w-full cursor-pointer items-center justify-between gap-4 rounded-3xl bg-dark-green p-7 text-left text-white sm:p-10"
              >
                <span>
                  <span className="block text-sm text-white/70">Next collection</span>
                  <span className="mt-1 block font-serif text-2xl font-semibold sm:text-4xl">{nextCategory.label}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-dark-green transition-transform duration-300 group-hover:translate-x-2"
                >
                  <ArrowRight className="h-6 w-6" />
                </span>
              </button>
            )}
          </Container>
        </section>
      </div>
    </>
  );
}