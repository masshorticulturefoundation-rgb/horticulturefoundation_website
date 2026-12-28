import type { NavItem } from '@/types';

export const mainNavigation: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Projects', to: '/projects' },
  { label: 'Groups', to: '/groups' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export const navCta = {
  label: 'Get in Touch',
  to: '/contact',
} as const;
