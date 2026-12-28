export interface OrganizationInfo {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
}

export interface FocusArea {
  id: string;
  title: string;
  description: string;
  iconName: 'sprout' | 'users' | 'flower' | 'handshake';
}

export interface NavItem {
  label: string;
  to: string;
}

export interface ContactInfo {
  phone: string;
  whatsapp?: string;
  email: string;
  address?: string;
  googleMapsUrl?: string;
  googleMapsEmbedUrl?: string;
  socialLinks: Array<{
    platform: 'facebook' | 'youtube' | 'instagram' | 'whatsapp';
    label: string;
    url: string;
  }>;
}

export interface AboutObjective {
  id: string;
  title: string;
  description: string;
  iconName:
    | 'users'
    | 'sprout'
    | 'shopping-bag'
    | 'book-open'
    | 'briefcase'
    | 'landmark'
    | 'building-2'
    | 'award'
    | 'trees'
    | 'heart-handshake'
    | 'file-text';
}

export interface AboutApproachStage {
  stage: number;
  title: string;
  description: string;
}

export interface AboutFocusItem {
  id: string;
  title: string;
  description: string;
}

export interface AboutContent {
  title: string;
  bannerSubtitle: string;
  hero: {
    heading: string;
    description: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
  };
  whoWeAre: {
    eyebrow: string;
    heading: string;
    floatingLabel: string;
    paragraphs: string[];
  };
  introduction: string;
  history?: string;
  mission: {
    eyebrow: string;
    title: string;
    heading: string;
    description: string;
    points: string[];
  };
  vision: {
    eyebrow: string;
    title: string;
    heading: string;
    description: string;
  };
  objectivesSection: {
    eyebrow: string;
    heading: string;
    items: AboutObjective[];
  };
  objectives: string[];
  approachSection: {
    eyebrow: string;
    heading: string;
    disclaimer: string;
    stages: AboutApproachStage[];
  };
  whoWeSupport: {
    eyebrow: string;
    heading: string;
    groups: string[];
    nonDiscriminationStatement: string;
  };
  focusAreasSection: {
    heading: string;
    subtitle: string;
    items: AboutFocusItem[];
  };
  locationSection: {
    eyebrow: string;
    heading: string;
    directionsLabel: string;
  };
  closingCta: {
    heading: string;
    description: string;
    primaryCtaLabel: string;
    primaryCtaTo: string;
    secondaryCtaLabel: string;
    secondaryCtaTo: string;
  };
  approach?: {
    title: string;
    description: string;
  };
  communityParticipation?: {
    title: string;
    description: string;
  };
}

export interface OrganizationLocation {
  organizationName: string;
  address: string;
  addressLines: string[];
  latitude: number | null;
  longitude: number | null;
  googleMapsUrl: string | null;
  embedUrl: string | null;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  overviewImage?: string;
  activitiesBannerImage?: string;
  activitiesImage?: string;
  supportImage?: string;
  videoUrl?: string;
  isPublished: boolean;
  featured?: boolean;
  tag?: string;
  category?: string;
  crop?: string;
  targetBeneficiaries?: string;
  overview?: string[];
  location?: string;
  startYear?: number;
  status?: 'ongoing' | 'completed';
  objectives?: string[];
  activities?: string[];
  beneficiarySupport?: string[];
  expectedOutcomes?: string[];
  gallery?: string[];
}

export interface Group {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  galleryTag: string;
  isPublished: boolean;
}

export interface GalleryImage {
  id: string;
  publicId: string;
  secureUrl: string;
  alt: string;
  caption?: string;
  category: string;
  tag: string;
  width?: number;
  height?: number;
}

export interface GalleryCategory {
  id: string;
  label: string;
  tag: string;
}
