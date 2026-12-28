import { aboutContent } from '@/data/about/about-content';
import { SeoHead } from '@/components/common/SeoHead';
import { AboutHero } from '@/features/about/components/AboutHero';
import { AboutStorySections } from '@/features/about/components/AboutStorySections';
import { AboutObjectivesAndApproach } from '@/features/about/components/AboutObjectivesAndApproach';
import { AboutLocationAndCta } from '@/features/about/components/AboutLocationAndCta';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Us"
        description={aboutContent.introduction}
      />
      <AboutHero />
      <AboutStorySections />
      <AboutObjectivesAndApproach />
      <AboutLocationAndCta />
    </>
  );
}
