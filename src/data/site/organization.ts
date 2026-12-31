import type { FocusArea, OrganizationInfo } from '@/types';

export const organization: OrganizationInfo = {
  name: 'Mass Horticulture Foundation',
  shortName: 'MHF',
  tagline: 'Cultivate • Empower • Prosper',
  description:
    'Mass Horticulture Foundation is dedicated to promoting sustainable horticulture, community participation, and farmer support.',
  // Add verified registration number here once confirmed (e.g. 'Reg. No. ...'):
  registrationNumber: undefined,
};

export const focusAreas: FocusArea[] = [
  {
    id: 'sustainable-agriculture',
    title: 'Sustainable Agriculture',
    description:
      'Supporting environmentally responsible cultivation practices for long-term soil and farm health.',
    iconName: 'sprout',
  },
  {
    id: 'community-development',
    title: 'Community Development',
    description:
      'Strengthening rural livelihoods through collective groups and shared agricultural initiatives.',
    iconName: 'users',
  },
  {
    id: 'floriculture-development',
    title: 'Floriculture Development',
    description:
      'Encouraging high-value ornamental and flower cultivation opportunities for local growers.',
    iconName: 'flower',
  },
  {
    id: 'farmer-support',
    title: 'Farmer Support',
    description:
      'Providing practical guidance, training, and community linkages to empower farming families.',
    iconName: 'handshake',
  },
];
