export type SiteImageKey =
  | 'logo'
  | 'homeHero'
  | 'aboutBanner'
  | 'aboutIntro'
  | 'aboutMission'
  | 'aboutCommunity'
  | 'projectsBanner'
  | 'groupsBanner'
  | 'galleryBanner'
  | 'contactBanner';

export interface HeroSlide {
  src: string;
  alt: string;
}

/**
 * Centralized static image configuration.
 * Replace empty strings with verified Cloudinary delivery URLs
 * once client assets are uploaded.
 */
export const siteImages: Record<SiteImageKey, string> = {
  logo: 'https://res.cloudinary.com/j3473vc0/image/upload/v1798259854/logo.png',
  homeHero:
    'https://res.cloudinary.com/j3473vc0/image/upload/v1798260443/Duck-ai-image-2026-12-26-04-42.jpg',
  aboutBanner:
    'https://res.cloudinary.com/j3473vc0/image/upload/v1798274898/about_banner.jpg',
  aboutIntro:
    'https://res.cloudinary.com/j3473vc0/image/upload/v1798701976/IMG_20261231_093757.png',
  aboutMission: '',
  aboutCommunity: '',
  projectsBanner:
    'https://res.cloudinary.com/j3473vc0/image/upload/v1798261042/pexels-tran-le-tuan-865376-9792165.jpg',
  groupsBanner: 'https://res.cloudinary.com/j3473vc0/image/upload/v1798460240/group_banner1.jpg',
  galleryBanner: 'https://res.cloudinary.com/j3473vc0/image/upload/v1798460734/gallery.jpg',
  contactBanner: 'https://res.cloudinary.com/j3473vc0/image/upload/v1798461010/contact.png',
};

/**
 * Home hero banner slideshow images.
 * Add 2 or more Cloudinary delivery URLs here to enable the automatic
 * crossfade slideshow on the Home page.
 */
export const homeHeroSlides: HeroSlide[] = [
  {
    src: 'https://res.cloudinary.com/j3473vc0/image/upload/v1798260866/pexels-nanamusic-31665672.jpg',
    alt: 'Mass Horticulture Foundation agricultural landscape',
  },
  {
    src: 'https://res.cloudinary.com/j3473vc0/image/upload/v1798260864/pexels-tima-miroshnichenko-6508563.jpg',
    alt: 'Horticulture cultivation and green fields',
  },
  {
    src: 'https://res.cloudinary.com/j3473vc0/image/upload/v1798260862/pexels-greta-hoffman-7728646.jpg',
    alt: 'Sustainable farming and floriculture',
  },
];
