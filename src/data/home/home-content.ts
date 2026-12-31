export interface HomeContent {
  hero: {
    eyebrow: string;
    headline: string;
    description: string;
    primaryCtaLabel: string;
    primaryCtaTo: string;
    videoUrl?: string;
    videoLabel?: string;
  };
  aboutPreview: {
    eyebrow: string;
    title: string;
    ctaLabel: string;
    ctaTo: string;
  };
  featuredProjects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaLabel: string;
    ctaTo: string;
    emptyMessage: string;
  };
  communityPreview: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaLabel: string;
    ctaTo: string;
  };
  galleryPreview: {
    eyebrow: string;
    title: string;
    description: string;
    ctaLabel: string;
    ctaTo: string;
  };
  editorialDivider: {
    items: string[];
    leftLabel: string;
    rightLabel: string;
  };
  contactCta: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCtaLabel: string;
    primaryCtaTo: string;
  };
}

export const homeContent: HomeContent = {
  hero: {
    eyebrow: 'Cultivate • Empower • Prosper',
    headline: 'Building a Greener and Prosperous Future',
    description:
      'Mass Horticulture Foundation is committed to promoting sustainable horticulture, floriculture, and community empowerment.',
    primaryCtaLabel: 'Explore Our Projects',
    primaryCtaTo: '/projects',
    // Set videoUrl only when a verified client video destination is provided:
    videoUrl: undefined,
    videoLabel: 'Watch Video',
  },
  aboutPreview: {
    eyebrow: 'About Us',
    title: 'About Our Foundation',
    ctaLabel: 'Learn More',
    ctaTo: '/about',
  },
  featuredProjects: {
    eyebrow: 'Our Initiatives',
    title: 'Our Projects',
    subtitle:
      'Verified horticultural and community development initiatives led by the foundation.',
    ctaLabel: 'View All Projects',
    ctaTo: '/projects',
    emptyMessage:
      'Verified project details are being finalized and will be published here soon.',
  },
  communityPreview: {
    eyebrow: 'Organised by Mass Horticulture Foundation',
    title: 'Groups Formed & Organised by Us',
    subtitle:
      'Self-help, joint liability, farmers, and women’s horticulture groups led and coordinated by Mass Horticulture Foundation.',
    ctaLabel: 'View All Groups',
    ctaTo: '/groups',
  },
  galleryPreview: {
    eyebrow: 'Our Gallery',
    title: 'Moments of Growth and Progress',
    description:
      'Explore photographs from our field activities, community meetings, and horticultural initiatives.',
    ctaLabel: 'Explore Full Gallery',
    ctaTo: '/gallery',
  },
  editorialDivider: {
    items: [
      'Sustainable Horticulture',
      'Collective Growth',
      'Community Voices',
      'Field Stories',
      'Rural Livelihoods',
      'Native Flora',
    ],
    leftLabel: 'From Community to Field',
    rightLabel: 'Moments in Pictures',
  },
  contactCta: {
    eyebrow: 'Connect With Us',
    title: 'Let’s Grow Together',
    description:
      'Reach out to Mass Horticulture Foundation for enquiries, community collaboration, or project information.',
    primaryCtaLabel: 'Get in Touch',
    primaryCtaTo: '/contact',
  },
};
