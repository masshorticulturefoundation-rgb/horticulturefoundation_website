export interface OrganizationInfo {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  /** Optional verified trust/society registration number. Leave undefined until confirmed. */
  registrationNumber?: string;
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
  phoneLabel?: string;
  landline?: string;
  landlineLabel?: string;
  officeHours?: string;
  officeHolidayNote?: string;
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

export interface ProjectSnapshotHighlight {
  label: string;
  value: string;
  iconName: 'maximize' | 'sprout' | 'users' | 'handshake';
}

export interface ProjectSnapshotBlock {
  question: string;
  answer: string;
  iconName: 'info' | 'flower' | 'users' | 'handshake';
}

export interface ProjectSnapshotStep {
  title: string;
  description: string;
}

export interface ProjectSnapshot {
  heading: string;
  summary: string;
  highlights: ProjectSnapshotHighlight[];
  blocks: ProjectSnapshotBlock[];
  processHeading: string;
  steps: ProjectSnapshotStep[];
}

export interface BrochureProjectDetails {
  projectIdentity: {
    projectName: string;
    theme: string;
    crop: string;
    approachSteps: string[];
  };
  organisation: {
    name: string;
    addressLines: string[];
    fullAddress: string;
    phone: string;
    landline?: string;
    coordinatorRoleLabel: string;
  };
  overview: {
    heading: string;
    summary: string;
    paragraphs: string[];
  };
  highlights: Array<{
    label: string;
    value: string;
    note?: string;
    iconName: 'ruler' | 'sprout' | 'indian-rupee' | 'clock' | 'calendar' | 'map-pin';
  }>;
  whyJasmine: {
    heading: string;
    intro: string;
    points: string[];
    explanation: string;
  };
  uses: {
    heading: string;
    items: Array<{
      label: string;
      iconName: 'flower' | 'sparkles' | 'flame' | 'heart' | 'sun' | 'store';
    }>;
  };
  marketDemand: {
    heading: string;
    priceRange: string;
    priceLabel: string;
    priceExplanation: string;
    occasionsHeading: string;
    occasions: string[];
    /** Kept in data only; NOT presented as a confirmed figure on the public UI. */
    unverifiedMarketFigureReference: string;
  };
  landRequirements: {
    heading: string;
    landArea: string;
    plantCount: string;
    summary: string;
    checklist: string[];
  };
  registration: {
    heading: string;
    amount: string;
    amountNote: string;
    description: string;
    steps: string[];
  };
  organisationSupport: {
    heading: string;
    intro: string;
    items: Array<{
      title: string;
      description: string;
      iconName: 'sprout' | 'book-open' | 'eye' | 'refresh' | 'wrench' | 'store';
    }>;
  };
  farmerResponsibilities: {
    heading: string;
    intro: string;
    items: string[];
    costAllocationNote: string;
  };
  cultivationStages: {
    heading: string;
    intro: string;
    stages: Array<{
      code: string;
      title: string;
      steps: string[];
    }>;
    technicalNote: string;
  };
  harvesting: {
    heading: string;
    summary: string;
    dailyWorkNote: string;
    firstFloweringNote: string;
    points: string[];
  };
  marketingAndPayment: {
    collectionHeading: string;
    collectionDescription: string;
    marketingHeading: string;
    marketingDescription: string;
    marketRouteReference: string;
    paymentHeading: string;
    paymentDescription: string;
    paymentCycleReference: string;
    processSteps: Array<{
      title: string;
      description: string;
    }>;
  };
  income: {
    heading: string;
    dailyObjectiveValue: string;
    dailyObjectiveNote: string;
    priceRangeValue: string;
    priceRangeNote: string;
    formulas: Array<{
      label: string;
      formula: string;
    }>;
    expensesHeading: string;
    expenses: string[];
    examplesHeading: string;
    examplesDisclaimer: string;
    examples: Array<{
      quantity: string;
      rate: string;
      grossSales: string;
    }>;
  };
  beneficiaries: {
    heading: string;
    intro: string;
    groups: Array<{
      title: string;
      description: string;
    }>;
    eligibilityNote: string;
  };
  benefitsAndObjectives: {
    heading: string;
    items: string[];
  };
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  disclaimer: {
    heading: string;
    text: string;
  };
  /** Internal tracking only — MUST NOT be rendered publicly. */
  internalVerificationNotes: string[];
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
  incomeImage?: string;
  videoUrl?: string;
  isPublished: boolean;
  featured?: boolean;
  tag?: string;
  category?: string;
  crop?: string;
  targetBeneficiaries?: string;
  overview?: string[];
  snapshot?: ProjectSnapshot;
  brochure?: BrochureProjectDetails;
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
