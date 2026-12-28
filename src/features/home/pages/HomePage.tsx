import { SeoHead } from '@/components/common/SeoHead';
import { HeroSection } from '@/features/home/components/HeroSection';
import { FocusAreasSection } from '@/features/home/components/FocusAreasSection';
import { AboutPreviewSection } from '@/features/home/components/AboutPreviewSection';
import { FeaturedProjectsSection } from '@/features/home/components/FeaturedProjectsSection';
import { CommunityPreviewSection } from '@/features/home/components/CommunityPreviewSection';
import { EditorialDividerBand } from '@/features/home/components/EditorialDividerBand';
import { GalleryPreviewSection } from '@/features/home/components/GalleryPreviewSection';
import { ContactCtaSection } from '@/features/home/components/ContactCtaSection';

export function HomePage() {
  return (
    <>
      <SeoHead />
      <HeroSection />
      <FocusAreasSection />
      <AboutPreviewSection />
      <FeaturedProjectsSection />
      <CommunityPreviewSection />
      <EditorialDividerBand />
      <GalleryPreviewSection />
      <ContactCtaSection />
    </>
  );
}
