import type { GalleryCategory } from '@/types';

/**
 * Public Cloudinary configuration.
 * Only the public cloud name is used in browser code.
 * Never store API secrets or Admin API credentials in Vite env vars.
 */
export const cloudinaryConfig = {
  cloudName:
    (import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string | undefined)?.trim() ||
    '',
  requestTimeoutMs: 10_000,
  cacheTtlMs: 5 * 60 * 1000, // 5 minutes in-memory cache; Cloudinary CDN caches up to 1 hour
  maxRetries: 1,
} as const;

export const galleryTags = {
  general: 'mhf_gallery',
  shg: 'mhf_shg',
  jlg: 'mhf_jlg',
  farmersClub: 'mhf_farmers_club',
  womenHortiClub: 'mhf_women_horti_club',
} as const;

export const galleryCategories: GalleryCategory[] = [
  { id: 'all', label: 'All', tag: 'all' },
  { id: 'general', label: 'General Activities', tag: galleryTags.general },
  { id: 'shg', label: 'SHG', tag: galleryTags.shg },
  { id: 'jlg', label: 'JLG', tag: galleryTags.jlg },
  { id: 'farmers-club', label: 'Farmers Club', tag: galleryTags.farmersClub },
  {
    id: 'women-horti-club',
    label: 'Women Horti Club',
    tag: galleryTags.womenHortiClub,
  },
];

export function isCloudinaryConfigured(): boolean {
  return (
    cloudinaryConfig.cloudName.length > 0 &&
    cloudinaryConfig.cloudName !== 'your_cloud_name_here'
  );
}
