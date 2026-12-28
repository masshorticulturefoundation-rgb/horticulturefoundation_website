import type { OrganizationLocation } from '@/types';

/**
 * Centralized registered office location configuration.
 * Keep latitude, longitude, googleMapsUrl, and embedUrl updated here
 * without modifying UI components.
 */
export const organizationLocation: OrganizationLocation = {
  organizationName: 'Mass Horticulture Foundation',
  address:
    'Building No. 5/840, Ward 5, Thirupalur, Puthiyankam, Alathur Grama Panchayat, Alathur Taluk, Palakkad District, Kerala – 678541, India',
  addressLines: [
    'Mass Horticulture Foundation',
    'Building No. 5/840, Ward 5, Thirupalur',
    'Puthiyankam, Alathur Grama Panchayat',
    'Alathur Taluk, Palakkad District',
    'Kerala – 678541, India',
  ],
  latitude: 10.6461048,
  longitude: 76.5588608,
  googleMapsUrl: 'https://maps.app.goo.gl/hR7CEzyZDG2H2j7F9',
  embedUrl: null,
};
