import { galleryTags } from '@/config/cloudinary';
import type { Group } from '@/types';

/**
 * Centralized typed community group records.
 * Adding a new group here automatically adds it to the Groups page,
 * Home preview, and /gallery/groups/:slug route.
 */
export const groups: Group[] = [
  {
    id: 'shg',
    slug: 'shg',
    name: 'SHG (Self Help Groups)',
    description:
      'Community-based self-help collectives supporting shared savings, mutual aid, and horticultural livelihoods.',
    image: 'https://res.cloudinary.com/j3473vc0/image/upload/v1798453098/Shg_group.png',
    galleryTag: galleryTags.shg,
    isPublished: true,
  },
  {
    id: 'jlg',
    slug: 'jlg',
    name: 'JLG (Joint Liability Groups)',
    description:
      'Small farmer collectives collaborating on cultivation, resource sharing, and sustainable farm practices.',
    image: 'https://res.cloudinary.com/j3473vc0/image/upload/v1798453299/jlg_group.png',
    galleryTag: galleryTags.jlg,
    isPublished: true,
  },
  {
    id: 'farmers-club',
    slug: 'farmers-club',
    name: 'Farmers Club',
    description:
      'Grassroots farmer networks focused on knowledge exchange, crop diversification, and agricultural training.',
    image: 'https://res.cloudinary.com/j3473vc0/image/upload/v1798453609/Farmers_club.png',
    galleryTag: galleryTags.farmersClub,
    isPublished: true,
  },
  {
    id: 'women-horti-club',
    slug: 'women-horti-club',
    name: 'Women Horti Club',
    description:
      'Women-led horticultural groups fostering floriculture, kitchen gardening, and community leadership.',
    image: 'https://res.cloudinary.com/j3473vc0/image/upload/v1798453821/women_horti.png',
    galleryTag: galleryTags.womenHortiClub,
    isPublished: true,
  },
];
