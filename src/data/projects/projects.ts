import type { Project } from '@/types';

/**
 * Centralized typed project records.
 * Add verified client projects here; each published record automatically
 * renders a project card and a dedicated detail page at /projects/:slug.
 */
export const projects: Project[] = [
  {
    id: 'jasmine-cultivation-development',
    slug: 'jasmine-cultivation-development',
    title: 'Comprehensive Horticulture Development – Jasmine Cultivation Project',
    description:
      'A horticulture development initiative promoting small-scale bush jasmine cultivation among local households, particularly homemakers, through planting support, cultivation training, technical guidance and marketing assistance.',
    image:
      'https://res.cloudinary.com/j3473vc0/image/upload/v1798261518/pexels-ponvintage-36532765.jpg',
    overviewImage:
      'https://res.cloudinary.com/j3473vc0/image/upload/v1798271481/pexels-jahratreza-35991782.jpg',
    supportImage:
      'https://res.cloudinary.com/j3473vc0/image/upload/v1798271480/pexels-snsn-36667002.jpg',
    isPublished: true,
    featured: true,
    tag: 'Kutti Mulla',
    category: 'Floriculture Development',
    crop: 'Bush Jasmine (Kutti Mulla)',
    targetBeneficiaries: 'Homemakers and interested local households',
    location: 'Attappadi, Kottathara, Palakkad, Kerala',
    overview: [
      'The Comprehensive Horticulture Development Project focuses on encouraging household-level jasmine cultivation as an additional source of income.',
      'The initiative introduces bush jasmine cultivation to interested households and provides support throughout the cultivation process, including assistance with planting materials, cultivation techniques, plant maintenance and periodic field-level guidance.',
      'It also highlights the importance of connecting participating growers with marketing opportunities for harvested jasmine buds.',
    ],
    objectives: [
      'Encourage small-scale jasmine cultivation among local households.',
      'Create additional income opportunities for homemakers.',
      'Promote floriculture and horticultural development.',
      'Improve the economic stability of participating households.',
      'Provide practical cultivation knowledge and technical assistance.',
      'Establish a cultivation and marketing support network.',
    ],
    activities: [
      'Distribution of jasmine planting materials to selected participants.',
      'Training on planting methods and cultivation practices.',
      'Guidance on plant maintenance and care.',
      'Periodic field visits and plant-growth monitoring.',
      'Technical assistance from field coordinators.',
      'Support for replacing plants that fail during the initial establishment period.',
      'Assistance with the collection and marketing of harvested jasmine buds.',
    ],
    beneficiarySupport: [
      'Planting material support.',
      'Cultivation training.',
      'Technical guidance.',
      'Periodic field monitoring.',
      'Plant-care recommendations.',
      'Marketing and procurement support.',
    ],
    expectedOutcomes: [
      'Increased adoption of household-level jasmine cultivation.',
      'Additional income opportunities for participating families.',
      'Improved practical knowledge of floriculture.',
      'Greater participation of homemakers in horticultural activities.',
      'Stronger connections between growers and marketing channels.',
    ],
  },
];
